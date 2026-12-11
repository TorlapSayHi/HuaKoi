import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { HuaweiConfigService } from '../config/huawei.config.js';
import { HuaweiHealthClient } from './huawei-health.client.js';
import type {
  GpsPoint,
  HeartRateDayDto,
  HuaweiActivityRecord,
  HuaweiPolymerizeResponse,
  HuaweiSamplePoint,
  MetricAvailability,
  OverviewDto,
  PaceSplitDto,
  SleepDayDto,
  SleepSegmentDto,
  TimeSeriesPoint,
  WorkoutDetailDto,
  WorkoutSummaryDto,
} from './huawei-health.types.js';

const ACTIVITY_LABELS: Record<number, string> = {
  7: 'Walking',
  8: 'Running',
  9: 'Cycling',
  10: 'Hiking',
  11: 'Swimming',
  37: 'Rope Skipping',
  56: 'Outdoor Running',
  57: 'Indoor Running',
  58: 'Trail Running',
  83: 'Strength Training',
  97: 'Free Training',
};

const SLEEP_STAGE_MAP: Record<number, SleepSegmentDto['stage']> = {
  1: 'awake',
  2: 'light',
  3: 'deep',
  4: 'rem',
};

@Injectable()
export class HuaweiHealthService {
  constructor(
    private readonly client: HuaweiHealthClient,
    private readonly huaweiConfig: HuaweiConfigService,
  ) {}

  async getOverview(accessToken: string, dateIso: string): Promise<OverviewDto> {
    const { startMs, endMs } = this.dayRangeMs(dateIso);
    const { timeZone } = this.huaweiConfig.getOAuthConfig();

    const [steps, calories, distance, hr, sleep, latestWorkouts] =
      await Promise.all([
        this.safeMetric(async () => {
          const res = await this.client.polymerize(accessToken, {
            polymerizeWith: [{ dataTypeName: 'com.huawei.continuous.steps.delta' }],
            startTime: startMs,
            endTime: endMs,
            groupByTime: { groupPeriod: { unit: 'day', value: 1, timeZone } },
          });
          return { total: Math.round(this.sumField(res, 'steps_delta')) };
        }),
        this.safeMetric(async () => {
          const res = await this.client.polymerize(accessToken, {
            polymerizeWith: [{ dataTypeName: 'com.huawei.continuous.calories.burnt' }],
            startTime: startMs,
            endTime: endMs,
            groupByTime: { groupPeriod: { unit: 'day', value: 1, timeZone } },
          });
          return { totalKcal: Math.round(this.sumField(res, 'calories')) };
        }),
        this.safeMetric(async () => {
          const res = await this.client.polymerize(accessToken, {
            polymerizeWith: [{ dataTypeName: 'com.huawei.continuous.distance.delta' }],
            startTime: startMs,
            endTime: endMs,
            groupByTime: { groupPeriod: { unit: 'day', value: 1, timeZone } },
          });
          return { totalMeters: Math.round(this.sumField(res, 'distance')) };
        }),
        this.safeMetric(async () => {
          const hrDay = await this.getHeartRate(accessToken, dateIso);
          return {
            latestBpm: hrDay.latestBpm,
            minBpm: hrDay.minBpm,
            maxBpm: hrDay.maxBpm,
            points: hrDay.points,
          };
        }),
        this.safeMetric(async () => {
          const sleepDay = await this.getSleep(accessToken, dateIso);
          return {
            totalMinutes: sleepDay.totalMinutes,
            deepMinutes: sleepDay.deepMinutes,
            lightMinutes: sleepDay.lightMinutes,
            remMinutes: sleepDay.remMinutes,
            awakeMinutes: sleepDay.awakeMinutes,
          };
        }),
        this.safeMetric(async () => {
          const list = await this.getWorkouts(
            accessToken,
            startMs - 30 * 24 * 60 * 60 * 1000,
            endMs,
          );
          return list.slice(0, 5);
        }),
      ]);

    return {
      date: dateIso,
      steps,
      calories,
      distance,
      heartRate: hr,
      sleep,
      latestWorkouts,
    };
  }

  async getWorkouts(
    accessToken: string,
    startTimeMs: number,
    endTimeMs: number,
  ): Promise<WorkoutSummaryDto[]> {
    const res = await this.client.getActivityRecords(
      accessToken,
      startTimeMs,
      endTimeMs,
    );

    const records = res.activityRecord ?? [];
    return records
      .map((rec) => this.mapActivitySummary(rec))
      .sort((a, b) => b.startTimeMs - a.startTimeMs);
  }

  async getWorkoutDetail(
    accessToken: string,
    activityId: string,
    startTimeMs: number,
    endTimeMs: number,
  ): Promise<WorkoutDetailDto> {
    const recordsRes = await this.client.getActivityRecords(
      accessToken,
      startTimeMs,
      endTimeMs,
    );
    const record = (recordsRes.activityRecord ?? []).find(
      (r) => r.id === activityId,
    );

    if (!record) {
      throw new NotFoundException(`Workout ${activityId} not found in range.`);
    }

    const summary = this.mapActivitySummary(record);

    const [heartRateSeries, cadenceSeries, speedSeries, route] =
      await Promise.all([
        this.safeMetric(() =>
          this.fetchSeries(
            accessToken,
            'com.huawei.instantaneous.exercise_heart_rate',
            'bpm',
            record.startTime,
            record.endTime,
          ),
        ),
        this.safeMetric(() =>
          this.fetchSeries(
            accessToken,
            'com.huawei.instantaneous.steps.rate',
            'step_rate',
            record.startTime,
            record.endTime,
          ),
        ),
        this.safeMetric(() =>
          this.fetchSeries(
            accessToken,
            'com.huawei.instantaneous.speed',
            'speed',
            record.startTime,
            record.endTime,
          ),
        ),
        this.safeMetric(() =>
          this.fetchRoute(accessToken, record.startTime, record.endTime),
        ),
      ]);

    const hrValues = (heartRateSeries.data ?? []).map((p) => p.value);
    const cadValues = (cadenceSeries.data ?? []).map((p) => p.value);

    const paceSplits = this.extractPaceSplits(record);

    return {
      summary,
      maxHeartRateBpm: hrValues.length ? Math.max(...hrValues) : null,
      bestPaceSecPerKm: record.activitySummary?.paceSummary?.bestPace ?? null,
      avgCadenceSpm: cadValues.length
        ? Math.round(cadValues.reduce((a, b) => a + b, 0) / cadValues.length)
        : null,
      maxCadenceSpm: cadValues.length ? Math.max(...cadValues) : null,
      elevationGainMeters: this.extractSummaryNumber(
        record,
        'elevation_gain',
        'total_ascent',
      ),
      heartRateSeries,
      cadenceSeries,
      speedSeries,
      route,
      paceSplits,
    };
  }

  async getHeartRate(
    accessToken: string,
    dateIso: string,
  ): Promise<HeartRateDayDto> {
    const { startMs, endMs } = this.dayRangeMs(dateIso);
    const points = await this.fetchSeries(
      accessToken,
      'com.huawei.instantaneous.heart_rate',
      'bpm',
      startMs,
      endMs,
    );

    const values = points.map((p) => p.value);
    return {
      date: dateIso,
      minBpm: values.length ? Math.min(...values) : null,
      maxBpm: values.length ? Math.max(...values) : null,
      avgBpm: values.length
        ? Math.round(values.reduce((a, b) => a + b, 0) / values.length)
        : null,
      latestBpm: points.length ? points[points.length - 1].value : null,
      points,
    };
  }

  async getSleep(accessToken: string, dateIso: string): Promise<SleepDayDto> {
    const { startMs, endMs } = this.dayRangeMs(dateIso);
    // Look back 12 hours into the previous evening to capture overnight sleep
    const queryStartMs = startMs - 12 * 60 * 60 * 1000;

    const res = await this.client.polymerize(accessToken, {
      polymerizeWith: [{ dataTypeName: 'com.huawei.continuous.sleep.fragment' }],
      startTime: queryStartMs,
      endTime: endMs,
    });

    const segments: SleepSegmentDto[] = [];
    for (const group of res.group ?? []) {
      for (const set of group.sampleSet ?? []) {
        for (const pt of set.samplePoints ?? []) {
          const stateCode = this.readFieldNumber(pt, 'sleep_state');
          const stage =
            stateCode !== null ? SLEEP_STAGE_MAP[stateCode] : undefined;
          if (!stage) {
            continue;
          }
          const sMs = this.toMs(pt.startTime);
          const eMs = this.toMs(pt.endTime);
          const durationMinutes = Math.max(1, Math.round((eMs - sMs) / 60_000));
          segments.push({ stage, startTimeMs: sMs, endTimeMs: eMs, durationMinutes });
        }
      }
    }

    segments.sort((a, b) => a.startTimeMs - b.startTimeMs);

    const sumStage = (stage: SleepSegmentDto['stage']) =>
      segments
        .filter((s) => s.stage === stage)
        .reduce((acc, s) => acc + s.durationMinutes, 0);

    const deepMinutes = sumStage('deep');
    const lightMinutes = sumStage('light');
    const remMinutes = sumStage('rem');
    const awakeMinutes = sumStage('awake');

    return {
      date: dateIso,
      totalMinutes: deepMinutes + lightMinutes + remMinutes,
      bedTimeMs: segments.length ? segments[0].startTimeMs : null,
      wakeTimeMs: segments.length
        ? segments[segments.length - 1].endTimeMs
        : null,
      deepMinutes,
      lightMinutes,
      remMinutes,
      awakeMinutes,
      segments,
    };
  }

  private async fetchSeries(
    accessToken: string,
    dataTypeName: string,
    fieldName: string,
    startMs: number,
    endMs: number,
  ): Promise<TimeSeriesPoint[]> {
    const res = await this.client.polymerize(accessToken, {
      polymerizeWith: [{ dataTypeName }],
      startTime: startMs,
      endTime: endMs,
    });

    const points: TimeSeriesPoint[] = [];
    for (const group of res.group ?? []) {
      for (const set of group.sampleSet ?? []) {
        for (const pt of set.samplePoints ?? []) {
          const val = this.readFieldNumber(pt, fieldName);
          if (val !== null) {
            points.push({ timestampMs: this.toMs(pt.startTime), value: val });
          }
        }
      }
    }

    return points.sort((a, b) => a.timestampMs - b.timestampMs);
  }

  private async fetchRoute(
    accessToken: string,
    startMs: number,
    endMs: number,
  ): Promise<GpsPoint[]> {
    const res = await this.client.polymerize(accessToken, {
      polymerizeWith: [{ dataTypeName: 'com.huawei.instantaneous.location.sample' }],
      startTime: startMs,
      endTime: endMs,
    });

    const gps: GpsPoint[] = [];
    for (const group of res.group ?? []) {
      for (const set of group.sampleSet ?? []) {
        for (const pt of set.samplePoints ?? []) {
          const lat = this.readFieldNumber(pt, 'latitude');
          const lng = this.readFieldNumber(pt, 'longitude');
          if (lat !== null && lng !== null) {
            const altitude = this.readFieldNumber(pt, 'altitude') ?? undefined;
            gps.push({
              lat,
              lng,
              altitude,
              timestampMs: this.toMs(pt.startTime),
            });
          }
        }
      }
    }

    return gps.sort((a, b) => a.timestampMs - b.timestampMs);
  }

  private mapActivitySummary(rec: HuaweiActivityRecord): WorkoutSummaryDto {
    const durationSeconds = rec.activeTime
      ? Math.round(rec.activeTime / 1000)
      : Math.max(0, Math.round((rec.endTime - rec.startTime) / 1000));

    return {
      id: rec.id,
      name:
        rec.name?.trim() ||
        ACTIVITY_LABELS[rec.activityType] ||
        `Activity #${rec.activityType}`,
      activityType: rec.activityType,
      activityLabel:
        ACTIVITY_LABELS[rec.activityType] ?? `Type ${rec.activityType}`,
      startTimeMs: rec.startTime,
      endTimeMs: rec.endTime,
      durationSeconds,
      distanceMeters: this.extractSummaryNumber(rec, 'distance'),
      caloriesKcal: this.extractSummaryNumber(rec, 'calories'),
      avgHeartRateBpm: this.extractSummaryNumber(rec, 'avg_heart_rate', 'bpm'),
      avgPaceSecPerKm: rec.activitySummary?.paceSummary?.avgPace ?? null,
    };
  }

  private extractPaceSplits(rec: HuaweiActivityRecord): PaceSplitDto[] {
    const paceMap = rec.activitySummary?.paceSummary?.paceMap;
    if (!paceMap) {
      return [];
    }
    return Object.entries(paceMap)
      .map(([k, v]) => ({
        kilometer: Number(k),
        paceSecPerKm: Number(v),
      }))
      .filter((item) => Number.isFinite(item.kilometer) && Number.isFinite(item.paceSecPerKm))
      .sort((a, b) => a.kilometer - b.kilometer);
  }

  private extractSummaryNumber(
    rec: HuaweiActivityRecord,
    ...fieldNames: string[]
  ): number | null {
    for (const point of rec.activitySummary?.dataSummary ?? []) {
      for (const name of fieldNames) {
        const val = this.readFieldNumber(point, name);
        if (val !== null) {
          return val;
        }
      }
    }
    return null;
  }

  private sumField(res: HuaweiPolymerizeResponse, fieldName: string): number {
    let total = 0;
    for (const group of res.group ?? []) {
      for (const set of group.sampleSet ?? []) {
        for (const pt of set.samplePoints ?? []) {
          const val = this.readFieldNumber(pt, fieldName);
          if (val !== null) {
            total += val;
          }
        }
      }
    }
    return total;
  }

  private readFieldNumber(
    pt: HuaweiSamplePoint,
    fieldName: string,
  ): number | null {
    const field = pt.value?.find((v) => v.fieldName === fieldName);
    if (!field) {
      return null;
    }
    if (typeof field.floatValue === 'number') {
      return field.floatValue;
    }
    if (typeof field.integerValue === 'number') {
      return field.integerValue;
    }
    return null;
  }

  private async safeMetric<T>(
    loader: () => Promise<T>,
  ): Promise<MetricAvailability<T>> {
    try {
      const data = await loader();
      return { available: true, data };
    } catch (error) {
      if (error instanceof ForbiddenException) {
        return {
          available: false,
          reason: error.message,
          data: null,
        };
      }
      throw error;
    }
  }

  private dayRangeMs(dateIso: string): { startMs: number; endMs: number } {
    const start = new Date(`${dateIso}T00:00:00.000+07:00`);
    const end = new Date(`${dateIso}T23:59:59.999+07:00`);
    return { startMs: start.getTime(), endMs: end.getTime() };
  }

  private toMs(timestamp: number): number {
    return timestamp > 1e14 ? Math.floor(timestamp / 1_000_000) : timestamp;
  }
}
