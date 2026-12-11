export interface HuaweiFieldValue {
  fieldName: string;
  integerValue?: number;
  floatValue?: number;
  stringValue?: string;
  mapValue?: Array<{ key: string; value: { floatValue?: number; integerValue?: number; stringValue?: string } }>;
}

export interface HuaweiSamplePoint {
  startTime: number; // nanoseconds or milliseconds depending on endpoint
  endTime: number;
  dataTypeName: string;
  value: HuaweiFieldValue[];
}

export interface HuaweiSampleSet {
  dataCollectorId?: string;
  dataTypeName?: string;
  samplePoints?: HuaweiSamplePoint[];
}

export interface HuaweiPolymerizeGroup {
  startTime: number;
  endTime: number;
  sampleSet?: HuaweiSampleSet[];
}

export interface HuaweiPolymerizeResponse {
  group?: HuaweiPolymerizeGroup[];
}

export interface HuaweiActivityRecord {
  id: string;
  name?: string;
  description?: string;
  activityType: number;
  startTime: number; // ms
  endTime: number; // ms
  activeTime?: number; // ms
  timeZone?: string;
  activitySummary?: {
    dataSummary?: HuaweiSamplePoint[];
    paceSummary?: {
      avgPace?: number;
      bestPace?: number;
      paceMap?: Record<string, number>;
      partTimeMap?: Record<string, number>;
    };
  };
}

export interface HuaweiActivityRecordsResponse {
  activityRecord?: HuaweiActivityRecord[];
  cursor?: string;
}

export interface HuaweiHealthRecord {
  id: string;
  dataTypeName: string;
  startTime: number; // ns
  endTime: number; // ns
  fieldValues?: Record<string, { integerValue?: number; floatValue?: number; stringValue?: string }>;
  subDataRelation?: Array<{
    dataTypeName: string;
    dataCollectorId: string;
    startTime: number;
    endTime: number;
  }>;
}

export interface HuaweiHealthRecordsResponse {
  healthRecord?: HuaweiHealthRecord[];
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
