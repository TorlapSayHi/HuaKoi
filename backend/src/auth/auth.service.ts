import {
  BadGatewayException,
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import { HuaweiConfigService } from '../config/huawei.config.js';

export interface HuaweiTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  token_type: string;
  scope?: string;
}

export interface AuthStatusDto {
  configured: boolean;
  authenticated: boolean;
  missingEnv: string[];
  frontendUrl: string;
}

@Injectable()
export class AuthService {
  constructor(private readonly huaweiConfig: HuaweiConfigService) {}

  getStatus(accessToken: string | null): AuthStatusDto {
    const missingEnv = this.huaweiConfig.getMissingOAuthEnvKeys();
    const { frontendUrl } = this.huaweiConfig.getOAuthConfig();
    return {
      configured: missingEnv.length === 0,
      authenticated: Boolean(accessToken),
      missingEnv,
      frontendUrl,
    };
  }

  buildAuthorizeUrl(): { url: string; state: string } {
    this.ensureConfigured();
    const cfg = this.huaweiConfig.getOAuthConfig();
    const state = randomBytes(16).toString('hex');

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: cfg.clientId,
      redirect_uri: cfg.redirectUri,
      scope: cfg.scopes,
      access_type: 'offline',
      state,
    });

    return {
      url: `${cfg.oauthBaseUrl}/authorize?${params.toString()}`,
      state,
    };
  }

  async exchangeCodeForToken(code: string): Promise<HuaweiTokenResponse> {
    this.ensureConfigured();
    if (!code.trim()) {
      throw new BadRequestException('Missing authorization code.');
    }

    const cfg = this.huaweiConfig.getOAuthConfig();
    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      redirect_uri: cfg.redirectUri,
    });

    return this.requestToken(body);
  }

  async refreshAccessToken(refreshToken: string): Promise<HuaweiTokenResponse> {
    this.ensureConfigured();
    if (!refreshToken.trim()) {
      throw new UnauthorizedException('Missing refresh token.');
    }

    const cfg = this.huaweiConfig.getOAuthConfig();
    const body = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
    });

    return this.requestToken(body);
  }

  private async requestToken(
    body: URLSearchParams,
  ): Promise<HuaweiTokenResponse> {
    const cfg = this.huaweiConfig.getOAuthConfig();
    const response = await fetch(`${cfg.oauthBaseUrl}/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });

    const payload = (await response.json().catch(() => null)) as
      | (HuaweiTokenResponse & { error?: string; error_description?: string })
      | null;

    if (!response.ok || !payload?.access_token) {
      const detail =
        payload?.error_description ??
        payload?.error ??
        `HTTP ${response.status}`;
      throw new BadGatewayException(
        `Huawei OAuth token request failed: ${detail}`,
      );
    }

    return payload;
  }

  private ensureConfigured(): void {
    const missing = this.huaweiConfig.getMissingOAuthEnvKeys();
    if (missing.length > 0) {
      throw new ServiceUnavailableException(
        `Huawei OAuth is not configured. Missing environment variables: ${missing.join(', ')}`,
      );
    }
  }
}
