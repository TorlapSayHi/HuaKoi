export interface AuthStatusDto {
  configured: boolean;
  authenticated: boolean;
  missingEnv: string[];
  frontendUrl: string;
}

export interface MetricAvailability<T> {
  available: boolean;
  reason?: string;
  data: T | null;
}

export interface TimeSeriesPoint {
  timestampMs: number;
  value: number;
}

export interface WorkoutSummaryDto {
  id: string;
  name: string;
  activityType: number;
  activityLabel: string;
  startTimeMs: number;
  endTimeMs: number;
  durationSeconds: number;
  distanceMeters: number | null;
  caloriesKcal: number | null;
  avgHeartRateBpm: number | null;
  avgPaceSecPerKm: number | null;
}

export interface OverviewDto {
  date: string;
  steps: MetricAvailability<{ total: number }>;
  calories: MetricAvailability<{ totalKcal: number }>;
  distance: MetricAvailability<{ totalMeters: number }>;
  heartRate: MetricAvailability<{
    latestBpm: number | null;
    minBpm: number | null;
    maxBpm: number | null;
    points: TimeSeriesPoint[];
  }>;
  sleep: MetricAvailability<{
    totalMinutes: number;
    deepMinutes: number;
    lightMinutes: number;
    remMinutes: number;
    awakeMinutes: number;
  }>;
  latestWorkouts: MetricAvailability<WorkoutSummaryDto[]>;
}

export interface GpsPoint {
  lat: number;
  lng: number;
  altitude?: number;
  timestampMs: number;
}

export interface PaceSplitDto {
  kilometer: number;
  paceSecPerKm: number;
}

export interface WorkoutDetailDto {
  summary: WorkoutSummaryDto;
  maxHeartRateBpm: number | null;
  bestPaceSecPerKm: number | null;
  avgCadenceSpm: number | null;
  maxCadenceSpm: number | null;
  elevationGainMeters: number | null;
  heartRateSeries: MetricAvailability<TimeSeriesPoint[]>;
  cadenceSeries: MetricAvailability<TimeSeriesPoint[]>;
  speedSeries: MetricAvailability<TimeSeriesPoint[]>;
  route: MetricAvailability<GpsPoint[]>;
  paceSplits: PaceSplitDto[];
}

export interface HeartRateDayDto {
  date: string;
  minBpm: number | null;
  maxBpm: number | null;
  avgBpm: number | null;
  latestBpm: number | null;
  points: TimeSeriesPoint[];
}

export interface SleepSegmentDto {
  stage: 'deep' | 'light' | 'rem' | 'awake';
  startTimeMs: number;
  endTimeMs: number;
  durationMinutes: number;
}

export interface SleepDayDto {
  date: string;
  totalMinutes: number;
  bedTimeMs: number | null;
  wakeTimeMs: number | null;
  deepMinutes: number;
  lightMinutes: number;
  remMinutes: number;
  awakeMinutes: number;
  segments: SleepSegmentDto[];
}
