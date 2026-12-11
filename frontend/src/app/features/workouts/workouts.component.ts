import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { WorkoutSummaryDto } from '../../core/models/health.models';
import { HealthApiService } from '../../core/services/health-api.service';
import {
  formatDateTime,
  formatDistanceKm,
  formatDuration,
  formatPace,
} from '../../core/utils/format.util';

@Component({
  selector: 'app-workouts',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page-head">
      <div>
        <h1>Workouts</h1>
        <p class="subtitle">Last 30 days from Huawei Health activity records</p>
      </div>
      <div class="summary-chips">
        <span class="badge">{{ workouts().length }} sessions</span>
        <span class="badge">{{ totalKm() }} km</span>
        <span class="badge">{{ totalKcal().toLocaleString() }} kcal</span>
      </div>
    </div>

    @if (!api.authStatus()?.authenticated) {
      <div class="card empty-state">
        Connect your HUAWEI ID to view your workouts.
      </div>
    } @else if (loading()) {
      <div class="card empty-state">Loading workouts...</div>
    } @else if (errorMessage()) {
      <div class="card error-card">{{ errorMessage() }}</div>
    } @else if (workouts().length === 0) {
      <div class="card empty-state">No workouts found in the last 30 days.</div>
    } @else {
      <div class="card table-card">
        <table class="workouts-table">
          <thead>
            <tr>
              <th>Workout</th>
              <th>Type</th>
              <th>Date</th>
              <th>Distance</th>
              <th>Duration</th>
              <th>Avg Pace</th>
              <th>Avg HR</th>
              <th>Calories</th>
            </tr>
          </thead>
          <tbody>
            @for (w of workouts(); track w.id) {
              <tr
                class="clickable-row"
                [routerLink]="['/workouts', w.id]"
                [queryParams]="{ startTime: w.startTimeMs - 1000, endTime: w.endTimeMs + 1000 }"
              >
                <td class="w-title">{{ w.name }}</td>
                <td><span class="badge">{{ w.activityLabel }}</span></td>
                <td class="muted">{{ formatDateTime(w.startTimeMs) }}</td>
                <td>{{ w.distanceMeters !== null ? formatDistanceKm(w.distanceMeters) + ' km' : '--' }}</td>
                <td>{{ formatDuration(w.durationSeconds) }}</td>
                <td>{{ formatPace(w.avgPaceSecPerKm) }}</td>
                <td>{{ w.avgHeartRateBpm !== null ? w.avgHeartRateBpm + ' bpm' : '--' }}</td>
                <td>{{ w.caloriesKcal !== null ? w.caloriesKcal + ' kcal' : '--' }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
  styles: `
    .page-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      margin-bottom: 20px;
      flex-wrap: wrap;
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
    .summary-chips {
      display: flex;
      gap: 8px;
    }
    .table-card {
      padding: 0;
      overflow-x: auto;
    }
    .workouts-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    .workouts-table th,
    .workouts-table td {
      padding: 14px 16px;
      text-align: left;
      border-bottom: 1px solid var(--border-subtle);
    }
    .workouts-table th {
      color: var(--text-muted);
      font-weight: 600;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .clickable-row {
      cursor: pointer;
      transition: background 0.12s ease;
    }
    .clickable-row:hover {
      background: var(--bg-elevated);
    }
    .w-title {
      font-weight: 600;
      color: var(--text-primary);
    }
    .muted {
      color: var(--text-secondary);
    }
    .error-card {
      color: #fca5a5;
      border-color: rgba(239, 68, 68, 0.4);
    }
  `,
})
export class WorkoutsComponent {
  readonly api = inject(HealthApiService);
  readonly workouts = signal<WorkoutSummaryDto[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly formatDateTime = formatDateTime;
  readonly formatDistanceKm = formatDistanceKm;
  readonly formatDuration = formatDuration;
  readonly formatPace = formatPace;

  readonly totalKm = computed(() =>
    (
      this.workouts().reduce((acc, w) => acc + (w.distanceMeters ?? 0), 0) /
      1000
    ).toFixed(1),
  );

  readonly totalKcal = computed(() =>
    Math.round(
      this.workouts().reduce((acc, w) => acc + (w.caloriesKcal ?? 0), 0),
    ),
  );

  constructor() {
    effect(() => {
      if (!this.api.authStatus()?.authenticated) {
        this.workouts.set([]);
        return;
      }
      this.loading.set(true);
      this.errorMessage.set(null);
      this.api.getWorkouts().subscribe({
        next: (list) => {
          this.workouts.set(list);
          this.loading.set(false);
        },
        error: (err) => {
          this.errorMessage.set(err?.error?.message ?? 'Failed to load workouts.');
          this.loading.set(false);
        },
      });
    });
  }
}
