import {
  BadGatewayException,
  ForbiddenException,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { HuaweiConfigService } from '../config/huawei.config.js';
import type {
  HuaweiActivityRecordsResponse,
  HuaweiHealthRecordsResponse,
  HuaweiPolymerizeResponse,
} from './huawei-health.types.js';

@Injectable()
export class HuaweiHealthClient {
  constructor(private readonly huaweiConfig: HuaweiConfigService) {}

  async polymerize(
    accessToken: string,
    body: {
      polymerizeWith: Array<{ dataTypeName: string }>;
      startTime: number;
      endTime: number;
      groupByTime?: {
        groupPeriod: { unit: 'day' | 'hour' | 'minute'; value: number; timeZone: string };
      };
    },
  ): Promise<HuaweiPolymerizeResponse> {
    return this.request<HuaweiPolymerizeResponse>(
      accessToken,
      '/sampleSet:polymerize',
      {
        method: 'POST',
        body: JSON.stringify(body),
      },
    );
  }

  async getActivityRecords(
    accessToken: string,
    startTimeMs: number,
    endTimeMs: number,
    activityType?: number,
  ): Promise<HuaweiActivityRecordsResponse> {
    const params = new URLSearchParams({
      startTime: String(startTimeMs),
      endTime: String(endTimeMs),
    });
    if (activityType !== undefined) {
      params.set('activityType', String(activityType));
    }

    return this.request<HuaweiActivityRecordsResponse>(
      accessToken,
      `/activityRecords?${params.toString()}`,
      { method: 'GET' },
    );
  }

  async getHealthRecords(
    accessToken: string,
    dataTypeName: string,
    startTimeNs: string,
    endTimeNs: string,
  ): Promise<HuaweiHealthRecordsResponse> {
    const params = new URLSearchParams({
      dataType: dataTypeName,
      startTime: startTimeNs,
      endTime: endTimeNs,
    });

    return this.request<HuaweiHealthRecordsResponse>(
      accessToken,
      `/healthRecords?${params.toString()}`,
      { method: 'GET' },
    );
  }

  private async request<T>(
    accessToken: string,
    path: string,
    init: RequestInit,
  ): Promise<T> {
    const missing = this.huaweiConfig.getMissingOAuthEnvKeys();
    if (missing.length > 0) {
      throw new ServiceUnavailableException(
        `Huawei Health API is not configured. Missing environment variables: ${missing.join(', ')}`,
      );
    }

    const cfg = this.huaweiConfig.getOAuthConfig();
    const url = `${cfg.healthApiBaseUrl}${path}`;

    const response = await fetch(url, {
      ...init,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'x-client-id': cfg.clientId,
        'Content-Type': 'application/json',
        ...init.headers,
      },
    });

    const text = await response.text();
    const parsed = text ? (JSON.parse(text) as Record<string, unknown>) : null;

    if (response.status === 401) {
      throw new UnauthorizedException(
        'Huawei access token expired or invalid. Please sign in again or refresh the token.',
      );
    }

    if (response.status === 403) {
      const msg =
        (parsed?.['error_description'] as string | undefined) ??
        (parsed?.['message'] as string | undefined) ??
        'Scope not granted or insufficient Health Kit permission.';
      throw new ForbiddenException(msg);
    }

    if (!response.ok) {
      const msg =
        (parsed?.['error_description'] as string | undefined) ??
        (parsed?.['message'] as string | undefined) ??
        `HTTP ${response.status}`;
      throw new BadGatewayException(`Huawei Health API error: ${msg}`);
    }

    return (parsed ?? {}) as T;
  }
}
