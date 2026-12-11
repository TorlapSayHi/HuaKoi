import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { WorkoutDetailDto } from '../../core/models/health.models';
import { HealthApiService } from '../../core/services/health-api.service';
import {
  formatDateTime,
  formatDistanceKm,
  formatDuration,
  formatPace,
} from '../../core/utils/format.util';
import { AreaChartComponent } from '../../shared/components/area-chart.component';
import { WorkoutMapComponent } from '../../shared/components/workout-map.component';

@Component({
  selector: 'app-workout-detail',
  standalone: true,
  imports: [RouterLink, AreaChartComponent, WorkoutMapComponent],
  template: `
    <div class="back-row">
      <a routerLink="/workouts" class="back-link">&larr; Back to Workouts</a>
    </div>

    @if (loading()) {
      <div class="card empty-state">Loading workout details...</div>
    } @else if (errorMessage()) {
      <div class="card error-card">{{ errorMessage() }}</div>
    } @else if (detail(); as d) {
      <div class="detail-head">
        <div>
          <span class="badge">{{ d.summary.activityLabel }}</span>
          <h1>{{ d.summary.name }}</h1>
          <p class="subtitle">{{ formatDateTime(d.summary.startTimeMs) }}</p>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="card">
          <div class="card-title">Distance</div>
          <div class="metric-value">
            {{ formatDistanceKm(d.summary.distanceMeters) }}
            <span class="metric-unit">km</span>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Duration</div>
          <div class="metric-value">{{ formatDuration(d.summary.durationSeconds) }}</div>
        </div>
        <div class="card">
          <div class="card-title">Avg Pace</div>
          <div class="metric-value">{{ formatPace(d.summary.avgPaceSecPerKm) }}</div>
        </div>
        <div class="card">
          <div class="card-title">Calories</div>
          <div class="metric-value">
            {{ d.summary.caloriesKcal ?? '--' }}
            <span class="metric-unit">kcal</span>
          </div>
        </div>
      </div>

      <div class="tabs">
        <button
          class="tab-btn"
          [class.active]="activeTab() === 'route'"
          (click)="activeTab.set('route')"
        >
          Route & Pace
        </button>
        <button
          class="tab-btn"
          [class.active]="activeTab() === 'charts'"
          (click)="activeTab.set('charts')"
        >
          Charts (HR / Cadence / Speed)
        </button>
      </div>

      @if (activeTab() === 'route') {
        <div class="route-grid">
          <div class="card">
            <h2 class="card-title">GPS Route</h2>
            @if (d.route.available && d.route.data) {
              <app-workout-map [points]="d.route.data" />
            } @else {
              <div class="badge badge-warn">{{ d.route.reason || 'Route unavailable' }}</div>
            }
          </div>

          <div class="card">
            <h2 class="card-title">Pace Splits (per km)</h2>
            @if (d.paceSplits.length === 0) {
              <div class="empty-state">No kilometer splits available</div>
            } @else {
              <div class="splits-list">
                @for (s of d.paceSplits; track s.kilometer) {
                  <div class="split-row">
                    <span class="split-km">KM {{ s.kilometer }}</span>
                    <div class="split-bar-bg">
                      <div
                        class="split-bar-fill"
                        [style.width.%]="splitPercent(s.paceSecPerKm)"
                      ></div>
                    </div>
                    <span class="split-val">{{ formatPace(s.paceSecPerKm) }}</span>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      } @else {
        <div class="charts-stack">
          <div class="card">
            <div class="chart-head">
              <h2 class="card-title">Heart Rate</h2>
              <span class="muted">
                Avg {{ d.summary.avgHeartRateBpm ?? '--' }} · Max
                {{ d.maxHeartRateBpm ?? '--' }} bpm
              </span>
            </div>
            @if (d.heartRateSeries.available && d.heartRateSeries.data) {
              <app-area-chart
                [points]="d.heartRateSeries.data"
                color="#ef4444"
                unit="bpm"
                idSuffix="workout-hr"
              />
            } @else {
              <div class="badge badge-warn">
                {{ d.heartRateSeries.reason || 'Unavailable' }}
              </div>
            }
          </div>

          <div class="card">
            <div class="chart-head">
              <h2 class="card-title">Cadence</h2>
              <span class="muted">
                Avg {{ d.avgCadenceSpm ?? '--' }} · Max
                {{ d.maxCadenceSpm ?? '--' }} spm
              </span>
            </div>
            @if (d.cadenceSeries.available && d.cadenceSeries.data) {
              <app-area-chart
                [points]="d.cadenceSeries.data"
                color="#f59e0b"
                unit="spm"
                idSuffix="workout-cadence"
              />
            } @else {
              <div class="badge badge-warn">
                {{ d.cadenceSeries.reason || 'Unavailable' }}
              </div>
            }
          </div>

          <div class="card">
            <h2 class="card-title">Speed</h2>
            @if (d.speedSeries.available && d.speedSeries.data) {
              <app-area-chart
                [points]="d.speedSeries.data"
                color="#22c55e"
                unit="m/s"
                idSuffix="workout-speed"
              />
            } @else {
              <div class="badge badge-warn">
                {{ d.speedSeries.reason || 'Unavailable' }}
              </div>
            }
          </div>
        </div>
      }
    }
  `,
  styles: `
    .back-row {
      margin-bottom: 12px;
    }
    .back-link {
      font-size: 13px;
      color: var(--text-secondary);
    }
    .back-link:hover {
      color: var(--accent-orange);
    }
    .detail-head h1 {
      margin: 8px 0 4px;
      font-size: 26px;
    }
    .subtitle {
      margin: 0 0 20px;
      font-size: 13px;
      color: var(--text-secondary);
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 20px;
    }
    .tabs {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }
    .tab-btn {
      padding: 8px 16px;
      border-radius: 10px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      color: var(--text-secondary);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .tab-btn.active {
      background: rgba(255, 107, 44, 0.15);
      border-color: var(--accent-orange);
      color: var(--accent-orange);
    }
    .route-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 16px;
    }
    .splits-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .split-row {
      display: grid;
      grid-template-columns: 56px 1fr 84px;
      align-items: center;
      gap: 10px;
      font-size: 13px;
    }
    .split-km {
      color: var(--text-muted);
      font-weight: 600;
    }
    .split-bar-bg {
      height: 10px;
      background: var(--bg-elevated);
      border-radius: 999px;
      overflow: hidden;
    }
    .split-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--accent-orange), #fb923c);
      border-radius: 999px;
    }
    .split-val {
      text-align: right;
      font-weight: 600;
    }
    .charts-stack {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .chart-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }
    .chart-head .card-title {
      margin-bottom: 0;
    }
    .muted {
      font-size: 12px;
      color: var(--text-secondary);
    }
    .error-card {
      color: #fca5a5;
      border-color: rgba(239, 68, 68, 0.4);
    }
    @media (max-width: 1050px) {
      .kpi-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .route-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class WorkoutDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(HealthApiService);

  readonly detail = signal<WorkoutDetailDto | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly activeTab = signal<'route' | 'charts'>('route');

  readonly formatDateTime = formatDateTime;
  readonly formatDistanceKm = formatDistanceKm;
  readonly formatDuration = formatDuration;
  readonly formatPace = formatPace;

  private readonly maxSplitPace = computed(() => {
    const splits = this.detail()?.paceSplits ?? [];
    return splits.length ? Math.max(...splits.map((s) => s.paceSecPerKm)) : 1;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const startTime = this.route.snapshot.queryParamMap.get('startTime');
    const endTime = this.route.snapshot.queryParamMap.get('endTime');

    if (!id) {
      this.errorMessage.set('Missing workout ID.');
      return;
    }

    this.loading.set(true);
    this.api
      .getWorkoutDetail(
        id,
        startTime ? Number(startTime) : undefined,
        endTime ? Number(endTime) : undefined,
      )
      .subscribe({
        next: (res) => {
          this.detail.set(res);
          this.loading.set(false);
        },
        error: (err) => {
          this.errorMessage.set(
            err?.error?.message ?? 'Failed to load workout details.',
          );
          this.loading.set(false);
        },
      });
  }

  splitPercent(paceSecPerKm: number): number {
    return Math.max(15, Math.min(100, (paceSecPerKm / this.maxSplitPace()) * 100));
  }
}
