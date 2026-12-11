import { Component, computed, effect, inject, signal } from '@angular/core';
import type { SleepDayDto, SleepSegmentDto } from '../../core/models/health.models';
import { HealthApiService } from '../../core/services/health-api.service';
import { formatMinutesHours, formatTime } from '../../core/utils/format.util';

@Component({
  selector: 'app-sleep',
  standalone: true,
  template: `
    <div class="page-head">
      <div>
        <h1>Sleep</h1>
        <p class="subtitle">Overnight sleep stages & duration from Huawei Health</p>
      </div>
    </div>

    @if (!api.authStatus()?.authenticated) {
      <div class="card empty-state">Connect your HUAWEI ID to view sleep data.</div>
    } @else if (loading()) {
      <div class="card empty-state">Loading sleep data...</div>
    } @else if (errorMessage()) {
      <div class="card error-card">{{ errorMessage() }}</div>
    } @else if (sleep(); as s) {
      <div class="kpi-grid">
        <div class="card">
          <div class="card-title">Total Sleep</div>
          <div class="metric-value">{{ formatMinutesHours(s.totalMinutes) }}</div>
          <div class="sub">{{ formatTime(s.bedTimeMs) }} &rarr; {{ formatTime(s.wakeTimeMs) }}</div>
        </div>
        <div class="card">
          <div class="card-title">Deep Sleep</div>
          <div class="metric-value deep">{{ formatMinutesHours(s.deepMinutes) }}</div>
        </div>
        <div class="card">
          <div class="card-title">Light Sleep</div>
          <div class="metric-value light">{{ formatMinutesHours(s.lightMinutes) }}</div>
        </div>
        <div class="card">
          <div class="card-title">REM Sleep</div>
          <div class="metric-value rem">{{ formatMinutesHours(s.remMinutes) }}</div>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">Sleep Stages Timeline ({{ s.date }})</h2>
        @if (s.segments.length === 0) {
          <div class="empty-state">No sleep stage segments recorded for this date.</div>
        } @else {
          <div class="timeline-bar">
            @for (seg of s.segments; track seg.startTimeMs) {
              <div
                class="seg"
                [class]="'seg-' + seg.stage"
                [style.width.%]="segmentPercent(seg)"
                [title]="seg.stage.toUpperCase() + ': ' + seg.durationMinutes + 'm'"
              ></div>
            }
          </div>
          <div class="legend">
            <span><i class="dot deep-bg"></i> Deep</span>
            <span><i class="dot light-bg"></i> Light</span>
            <span><i class="dot rem-bg"></i> REM</span>
            <span><i class="dot awake-bg"></i> Awake ({{ s.awakeMinutes }}m)</span>
          </div>
        }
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
    .sub {
      margin-top: 6px;
      font-size: 12px;
      color: var(--text-secondary);
    }
    .deep { color: #7c3aed; }
    .light { color: #a855f7; }
    .rem { color: #f472b6; }
    .timeline-bar {
      display: flex;
      height: 44px;
      border-radius: 10px;
      overflow: hidden;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
    }
    .seg {
      height: 100%;
    }
    .seg-deep, .deep-bg { background: #6d28d9; }
    .seg-light, .light-bg { background: #a855f7; }
    .seg-rem, .rem-bg { background: #f472b6; }
    .seg-awake, .awake-bg { background: #f59e0b; }
    .legend {
      display: flex;
      gap: 20px;
      margin-top: 14px;
      font-size: 12px;
      color: var(--text-secondary);
    }
    .dot {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      margin-right: 6px;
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
export class SleepComponent {
  readonly api = inject(HealthApiService);
  readonly sleep = signal<SleepDayDto | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly formatMinutesHours = formatMinutesHours;
  readonly formatTime = formatTime;

  private readonly totalSpanMinutes = computed(() => {
    const segs = this.sleep()?.segments ?? [];
    return Math.max(
      1,
      segs.reduce((acc, s) => acc + s.durationMinutes, 0),
    );
  });

  constructor() {
    effect(() => {
      const status = this.api.authStatus();
      const date = this.api.selectedDate();
      if (!status?.authenticated) {
        this.sleep.set(null);
        return;
      }
      this.loading.set(true);
      this.errorMessage.set(null);
      this.api.getSleep(date).subscribe({
        next: (res) => {
          this.sleep.set(res);
          this.loading.set(false);
        },
        error: (err) => {
          this.errorMessage.set(err?.error?.message ?? 'Failed to load sleep.');
          this.loading.set(false);
        },
      });
    });
  }

  segmentPercent(seg: SleepSegmentDto): number {
    return (seg.durationMinutes / this.totalSpanMinutes()) * 100;
  }
}
