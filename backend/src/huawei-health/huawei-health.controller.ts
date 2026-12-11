import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Query,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { extractAccessToken } from '../common/cookie.util.js';
import { HuaweiHealthService } from './huawei-health.service.js';

@Controller('health')
export class HuaweiHealthController {
  constructor(private readonly healthService: HuaweiHealthService) {}

  @Get('overview')
  getOverview(@Req() req: Request, @Query('date') date?: string) {
    const token = this.requireToken(req);
    const dateIso = this.resolveDate(date);
    return this.healthService.getOverview(token, dateIso);
  }

  @Get('workouts')
  getWorkouts(
    @Req() req: Request,
    @Query('startTime') startTime?: string,
    @Query('endTime') endTime?: string,
  ) {
    const token = this.requireToken(req);
    const endMs = endTime ? Number(endTime) : Date.now();
    const startMs = startTime
      ? Number(startTime)
      : endMs - 30 * 24 * 60 * 60 * 1000;

    if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) {
      throw new BadRequestException('Invalid startTime or endTime.');
    }

    return this.healthService.getWorkouts(token, startMs, endMs);
  }

  @Get('workouts/:id')
  getWorkoutDetail(
    @Req() req: Request,
    @Param('id') id: string,
    @Query('startTime') startTime?: string,
    @Query('endTime') endTime?: string,
  ) {
    const token = this.requireToken(req);
    const endMs = endTime ? Number(endTime) : Date.now();
    const startMs = startTime
      ? Number(startTime)
      : endMs - 30 * 24 * 60 * 60 * 1000;

    if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) {
      throw new BadRequestException('Invalid startTime or endTime.');
    }

    return this.healthService.getWorkoutDetail(token, id, startMs, endMs);
  }

  @Get('heart-rate')
  getHeartRate(@Req() req: Request, @Query('date') date?: string) {
    const token = this.requireToken(req);
    return this.healthService.getHeartRate(token, this.resolveDate(date));
  }

  @Get('sleep')
  getSleep(@Req() req: Request, @Query('date') date?: string) {
    const token = this.requireToken(req);
    return this.healthService.getSleep(token, this.resolveDate(date));
  }

  private requireToken(req: Request): string {
    const token = extractAccessToken(req);
    if (!token) {
      throw new UnauthorizedException(
        'Not authenticated with Huawei ID. Please sign in first.',
      );
    }
    return token;
  }

  private resolveDate(date?: string): string {
    if (!date) {
      return new Date().toISOString().slice(0, 10);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new BadRequestException('Date must be in YYYY-MM-DD format.');
    }
    return date;
  }
}
