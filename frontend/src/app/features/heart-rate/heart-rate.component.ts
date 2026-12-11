import { Component, effect, inject, signal } from '@angular/core';
import type { HeartRateDayDto } from '../../core/models/health.models';
import { HealthApiService } from '../../core/services/health-api.service';
import { AreaChartComponent } from '../../shared/components/area-chart.component';

@Component({
  selector: 'app-heart-rate',
  standalone: true,
  imports: [AreaChartComponent],
  template: `
    <div class="page-head">
      <div>
        <h1>Heart Rate</h1>
        <p class="subtitle">24-hour instantaneous heart rate from Huawei Health</p>
      </div>
    </div>

    @if (!api.authStatus()?.authenticated) {
      <div class="card empty-state">Connect your HUAWEI ID to view heart rate data.</div>
    } @else if (loading()) {
      <div class="card empty-state">Loading heart rate data...</div>
    } @else if (errorMessage()) {
      <div class="card error-card">{{ errorMessage() }}</div>
    } @else if (data(); as hr) {
      <div class="kpi-grid">
        <div class="card">
          <div class="card-title">Latest</div>
          <div class="metric-value">
            {{ hr.latestBpm ?? '--' }} <span class="metric-unit">bpm</span>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Average</div>
          <div class="metric-value">
            {{ hr.avgBpm ?? '--' }} <span class="metric-unit">bpm</span>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Minimum</div>
          <div class="metric-value">
            {{ hr.minBpm ?? '--' }} <span class="metric-unit">bpm</span>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Maximum</div>
          <div class="metric-value">
            {{ hr.maxBpm ?? '--' }} <span class="metric-unit">bpm</span>
          </div>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">24-Hour Heart Rate Timeline ({{ hr.date }})</h2>
        <app-area-chart
          [points]="hr.points"
          color="#ef4444"
          unit="bpm"
          idSuffix="hr-day"
        />
      </div>
    }
  `,
  styles: `
    .page-head {
      margin-bottom: 20px;
    }
    h1 {
      margin: 0;
      font-size: 24px;
    }
    .subtitle {
      margin: 4px 0 0;
      font-size: 13px;
      color: var(--text-secondary);
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 16px;
    }
    .error-card {
      color: #fca5a5;
      border-color: rgba(239, 68, 68, 0.4);
    }
    @media (max-width: 900px) {
      .kpi-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  `,
})
export class HeartRateComponent {
  readonly api = inject(HealthApiService);
  readonly data = signal<HeartRateDayDto | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  constructor() {
    effect(() => {
      const status = this.api.authStatus();
      const date = this.api.selectedDate();
      if (!status?.authenticated) {
        this.data.set(null);
        return;
      }
      this.loading.set(true);
      this.errorMessage.set(null);
      this.api.getHeartRate(date).subscribe({
        next: (res) => {
          this.data.set(res);
          this.loading.set(false);
        },
        error: (err) => {
          this.errorMessage.set(err?.error?.message ?? 'Failed to load heart rate.');
          this.loading.set(false);
        },
      });
    });
  }
}
