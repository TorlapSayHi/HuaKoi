import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface HuaweiOAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  oauthBaseUrl: string;
  healthApiBaseUrl: string;
  scopes: string;
  timeZone: string;
  frontendUrl: string;
}

@Injectable()
export class HuaweiConfigService {
  constructor(private readonly config: ConfigService) {}

  getMissingOAuthEnvKeys(): string[] {
    const required = [
      'HUAWEI_CLIENT_ID',
      'HUAWEI_CLIENT_SECRET',
      'HUAWEI_REDIRECT_URI',
    ];
    return required.filter((key) => !this.config.get<string>(key)?.trim());
  }

  isOAuthConfigured(): boolean {
    return this.getMissingOAuthEnvKeys().length === 0;
  }

  getOAuthConfig(): HuaweiOAuthConfig {
    return {
      clientId: this.config.get<string>('HUAWEI_CLIENT_ID')?.trim() ?? '',
      clientSecret:
        this.config.get<string>('HUAWEI_CLIENT_SECRET')?.trim() ?? '',
      redirectUri:
        this.config.get<string>('HUAWEI_REDIRECT_URI')?.trim() ?? '',
      oauthBaseUrl:
        this.config.get<string>('HUAWEI_OAUTH_BASE_URL')?.trim() ??
        'https://oauth-login.cloud.huawei.com/oauth2/v3',
      healthApiBaseUrl:
        this.config.get<string>('HUAWEI_HEALTH_API_BASE_URL')?.trim() ??
        'https://health-api.cloud.huawei.com/healthkit/v2',
      scopes:
        this.config.get<string>('HUAWEI_SCOPES')?.trim() ??
        [
          'https://www.huawei.com/healthkit/step.read',
          'https://www.huawei.com/healthkit/heartrate.read',
          'https://www.huawei.com/healthkit/sleep.read',
          'https://www.huawei.com/healthkit/activity.read',
          'https://www.huawei.com/healthkit/calories.read',
          'https://www.huawei.com/healthkit/distance.read',
          'https://www.huawei.com/healthkit/location.read',
        ].join(' '),
      timeZone: this.config.get<string>('HUAWEI_TIMEZONE')?.trim() ?? '+0700',
      frontendUrl:
        this.config.get<string>('FRONTEND_URL')?.trim() ??
        'http://localhost:4200',
    };
  }
}
