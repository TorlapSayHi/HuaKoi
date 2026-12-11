import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import type {
  AuthStatusDto,
  HeartRateDayDto,
  OverviewDto,
  SleepDayDto,
  WorkoutDetailDto,
  WorkoutSummaryDto,
} from '../models/health.models';

@Injectable({ providedIn: 'root' })
export class HealthApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api';

  readonly authStatus = signal<AuthStatusDto | null>(null);
  readonly selectedDate = signal<string>(new Date().toISOString().slice(0, 10));

  loadAuthStatus(): Observable<AuthStatusDto> {
    return this.http
      .get<AuthStatusDto>(`${this.baseUrl}/auth/status`, {
        withCredentials: true,
      })
      .pipe(tap((status) => this.authStatus.set(status)));
  }

  loginUrl(): string {
    return `${this.baseUrl}/auth/login`;
  }

  logout(): Observable<{ loggedOut: boolean }> {
    return this.http
      .post<{ loggedOut: boolean }>(
        `${this.baseUrl}/auth/logout`,
        {},
        { withCredentials: true },
      )
      .pipe(
        tap(() => {
          const current = this.authStatus();
          if (current) {
            this.authStatus.set({ ...current, authenticated: false });
          }
        }),
      );
  }

  getOverview(date: string): Observable<OverviewDto> {
    const params = new HttpParams().set('date', date);
    return this.http.get<OverviewDto>(`${this.baseUrl}/health/overview`, {
      params,
      withCredentials: true,
    });
  }

  getWorkouts(startTimeMs?: number, endTimeMs?: number): Observable<WorkoutSummaryDto[]> {
    let params = new HttpParams();
    if (startTimeMs !== undefined) {
      params = params.set('startTime', String(startTimeMs));
    }
    if (endTimeMs !== undefined) {
      params = params.set('endTime', String(endTimeMs));
    }
    return this.http.get<WorkoutSummaryDto[]>(`${this.baseUrl}/health/workouts`, {
      params,
      withCredentials: true,
    });
  }

  getWorkoutDetail(
    id: string,
    startTimeMs?: number,
    endTimeMs?: number,
  ): Observable<WorkoutDetailDto> {
    let params = new HttpParams();
    if (startTimeMs !== undefined) {
      params = params.set('startTime', String(startTimeMs));
    }
    if (endTimeMs !== undefined) {
      params = params.set('endTime', String(endTimeMs));
    }
    return this.http.get<WorkoutDetailDto>(
      `${this.baseUrl}/health/workouts/${encodeURIComponent(id)}`,
      { params, withCredentials: true },
    );
  }

  getHeartRate(date: string): Observable<HeartRateDayDto> {
    const params = new HttpParams().set('date', date);
    return this.http.get<HeartRateDayDto>(`${this.baseUrl}/health/heart-rate`, {
      params,
      withCredentials: true,
    });
  }

  getSleep(date: string): Observable<SleepDayDto> {
    const params = new HttpParams().set('date', date);
    return this.http.get<SleepDayDto>(`${this.baseUrl}/health/sleep`, {
      params,
      withCredentials: true,
    });
  }
}
