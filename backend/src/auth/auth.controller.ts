import {
  BadRequestException,
  Controller,
  Get,
  Post,
  Query,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { extractAccessToken, parseCookies } from '../common/cookie.util.js';
import { HuaweiConfigService } from '../config/huawei.config.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly huaweiConfig: HuaweiConfigService,
  ) {}

  @Get('status')
  getStatus(@Req() req: Request) {
    const token = extractAccessToken(req);
    return this.authService.getStatus(token);
  }

  @Get('login')
  login(@Res() res: Response) {
    const { url, state } = this.authService.buildAuthorizeUrl();
    res.cookie('huawei_oauth_state', state, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 10 * 60 * 1000,
    });
    res.redirect(url);
  }

  @Get('callback')
  async callback(
    @Query('code') code: string | undefined,
    @Query('state') state: string | undefined,
    @Query('error') error: string | undefined,
    @Query('error_description') errorDescription: string | undefined,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const { frontendUrl } = this.huaweiConfig.getOAuthConfig();

    if (error) {
      const target = new URL(frontendUrl);
      target.searchParams.set('auth_error', errorDescription ?? error);
      return res.redirect(target.toString());
    }

    const cookies = parseCookies(req);
    const expectedState = cookies['huawei_oauth_state'];
    if (!state || !expectedState || state !== expectedState) {
      throw new BadRequestException('Invalid OAuth state parameter.');
    }

    if (!code) {
      throw new BadRequestException('Missing authorization code.');
    }

    const token = await this.authService.exchangeCodeForToken(code);
    res.clearCookie('huawei_oauth_state');

    const maxAgeMs = Math.max(token.expires_in, 60) * 1000;
    res.cookie('huawei_access_token', token.access_token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: maxAgeMs,
    });

    if (token.refresh_token) {
      res.cookie('huawei_refresh_token', token.refresh_token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
    }

    return res.redirect(frontendUrl);
  }

  @Post('refresh')
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const cookies = parseCookies(req);
    const refreshToken = cookies['huawei_refresh_token'];
    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token cookie present.');
    }

    const token = await this.authService.refreshAccessToken(refreshToken);
    res.cookie('huawei_access_token', token.access_token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: Math.max(token.expires_in, 60) * 1000,
    });

    if (token.refresh_token) {
      res.cookie('huawei_refresh_token', token.refresh_token, {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
    }

    return { refreshed: true, expiresIn: token.expires_in };
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('huawei_access_token');
    res.clearCookie('huawei_refresh_token');
    res.clearCookie('huawei_oauth_state');
    return { loggedOut: true };
  }
}
