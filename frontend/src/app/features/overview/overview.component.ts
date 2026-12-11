import { Component, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { OverviewDto } from '../../core/models/health.models';
import { HealthApiService } from '../../core/services/health-api.service';
import {
  formatDateTime,
  formatDistanceKm,
  formatDuration,
  formatMinutesHours,
  formatPace,
} from '../../core/utils/format.util';
import { AreaChartComponent } from '../../shared/components/area-chart.component';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [RouterLink, AreaChartComponent],
  template: `
    <div class="page-head">
      <div>
        <h1>Today Overview</h1>
        <p class="subtitle">Daily activity, heart rate, sleep & recent workouts</p>
      </div>
    </div>

    @if (api.authStatus(); as status) {
      @if (!status.configured) {
        <div class="card notice-card">
          <h3>Huawei OAuth Configuration Required</h3>
          <p>
            Set <code>{{ status.missingEnv.join(', ') }}</code> in the root
            <code>.env</code> file and restart the backend.
          </p>
        </div>
      } @else if (!status.authenticated) {
        <div class="card notice-card">
          <h3>Connect your HUAWEI ID</h3>
          <p>
            Sign in with your HUAWEI ID to fetch live health and workout metrics
            from Huawei Health Cloud API v2.
          </p>
          <a class="btn btn-primary" [href]="api.loginUrl()">Connect HUAWEI ID</a>
        </div>
      }
    }

    @if (errorMessage()) {
      <div class="card error-card">{{ errorMessage() }}</div>
    }

    @if (loading()) {
      <div class="card empty-state">Loading daily health metrics...</div>
    } @else if (overview(); as data) {
      <div class="kpi-grid">
        <div class="card">
          <h2 class="card-title">Steps</h2>
          @if (data.steps.available && data.steps.data) {
            <div class="metric-value">
              {{ data.steps.data.total.toLocaleString() }}
              <span class="metric-unit">steps</span>
            </div>
          } @else {
            <div class="badge badge-warn">{{ data.steps.reason || 'Unavailable' }}</div>
          }
        </div>

        <div class="card">
          <h2 class="card-title">Active Calories</h2>
          @if (data.calories.available && data.calories.data) {
            <div class="metric-value">
              {{ data.calories.data.totalKcal.toLocaleString() }}
              <span class="metric-unit">kcal</span>
            </div>
          } @else {
            <div class="badge badge-warn">{{ data.calories.reason || 'Unavailable' }}</div>
          }
        </div>

        <div class="card">
          <h2 class="card-title">Distance</h2>
          @if (data.distance.available && data.distance.data) {
            <div class="metric-value">
              {{ formatDistanceKm(data.distance.data.totalMeters) }}
              <span class="metric-unit">km</span>
            </div>
          } @else {
            <div class="badge badge-warn">{{ data.distance.reason || 'Unavailable' }}</div>
          }
        </div>

        <div class="card">
          <h2 class="card-title">Sleep</h2>
          @if (data.sleep.available && data.sleep.data) {
            <div class="metric-value">
              {{ formatMinutesHours(data.sleep.data.totalMinutes) }}
            </div>
            <div class="sub-metrics">
              Deep {{ data.sleep.data.deepMinutes }}m · Light
              {{ data.sleep.data.lightMinutes }}m · REM
              {{ data.sleep.data.remMinutes }}m
            </div>
          } @else {
            <div class="badge badge-warn">{{ data.sleep.reason || 'Unavailable' }}</div>
          }
        </div>
      </div>

      <div class="main-grid">
        <div class="card">
          <div class="card-head">
            <h2 class="card-title">Heart Rate</h2>
            @if (data.heartRate.available && data.heartRate.data?.latestBpm) {
              <span class="hr-now">
                {{ data.heartRate.data?.latestBpm }} bpm
              </span>
            }
          </div>
          @if (data.heartRate.available && data.heartRate.data) {
            <app-area-chart
              [points]="data.heartRate.data.points"
              color="#ef4444"
              unit="bpm"
              idSuffix="overview-hr"
            />
          } @else {
            <div class="badge badge-warn">{{ data.heartRate.reason || 'Unavailable' }}</div>
          }
        </div>

        <div class="card">
          <div class="card-head">
            <h2 class="card-title">Recent Workouts</h2>
            <a routerLink="/workouts" class="link">View all</a>
          </div>
          @if (data.latestWorkouts.available && data.latestWorkouts.data) {
            @if (data.latestWorkouts.data.length === 0) {
              <div class="empty-state">No workouts found in the last 30 days</div>
            } @else {
              <div class="workout-list">
                @for (w of data.latestWorkouts.data; track w.id) {
                  <a
                    class="workout-row"
                    [routerLink]="['/workouts', w.id]"
                    [queryParams]="{ startTime: w.startTimeMs - 1000, endTime: w.endTimeMs + 1000 }"
                  >
                    <div>
                      <div class="w-name">{{ w.name }}</div>
                      <div class="w-date">{{ formatDateTime(w.startTimeMs) }}</div>
                    </div>
                    <div class="w-stats">
                      @if (w.distanceMeters !== null) {
                        <span>{{ formatDistanceKm(w.distanceMeters) }} km</span>
                      }
                      <span>{{ formatDuration(w.durationSeconds) }}</span>
                      @if (w.avgPaceSecPerKm !== null) {
                        <span>{{ formatPace(w.avgPaceSecPerKm) }}</span>
                      }
                    </div>
                  </a>
                }
              </div>
            }
          } @else {
            <div class="badge badge-warn">
              {{ data.latestWorkouts.reason || 'Unavailable' }}
            </div>
          }
        </div>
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
      font-weight: 700;
    }
    .subtitle {
      margin: 4px 0 0;
      font-size: 13px;
      color: var(--text-secondary);
    }
    .notice-card {
      margin-bottom: 20px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
    .notice-card h3 {
      margin: 0;
      font-size: 16px;
    }
    .notice-card p {
      margin: 0;
      font-size: 13px;
      color: var(--text-secondary);
    }
    .error-card {
      margin-bottom: 20px;
      border-color: rgba(239, 68, 68, 0.4);
      color: #fca5a5;
      font-size: 13px;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 16px;
    }
    .sub-metrics {
      margin-top: 8px;
      font-size: 12px;
      color: var(--text-secondary);
    }
    .main-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 16px;
    }
    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    .card-head .card-title {
      margin-bottom: 0;
    }
    .hr-now {
      font-size: 15px;
      font-weight: 700;
      color: var(--accent-red);
    }
    .link {
      font-size: 12px;
      color: var(--accent-orange);
      font-weight: 600;
    }
    .workout-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .workout-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 10px;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      transition: border-color 0.15s ease;
    }
    .workout-row:hover {
      border-color: var(--accent-orange);
    }
    .w-name {
      font-size: 14px;
      font-weight: 600;
    }
    .w-date {
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 2px;
    }
    .w-stats {
      display: flex;
      gap: 12px;
      font-size: 13px;
      color: var(--text-secondary);
      font-weight: 500;
    }
    @media (max-width: 1050px) {
      .kpi-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .main-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class OverviewComponent {
  readonly api = inject(HealthApiService);
  readonly overview = signal<OverviewDto | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly formatDistanceKm = formatDistanceKm;
  readonly formatMinutesHours = formatMinutesHours;
  readonly formatDuration = formatDuration;
  readonly formatPace = formatPace;
  readonly formatDateTime = formatDateTime;

  constructor() {
    effect(() => {
      const status = this.api.authStatus();
      const date = this.api.selectedDate();
      if (!status?.authenticated) {
        this.overview.set(null);
        return;
      }
      this.fetchOverview(date);
    });
  }

  private fetchOverview(date: string): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.api.getOverview(date).subscribe({
      next: (res) => {
        this.overview.set(res);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.message ?? 'Failed to load overview.');
        this.loading.set(false);
      },
    });
  }
}
