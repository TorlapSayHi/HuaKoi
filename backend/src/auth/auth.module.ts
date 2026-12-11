import { Module } from '@nestjs/common';
import { HuaweiConfigService } from '../config/huawei.config.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService, HuaweiConfigService],
  exports: [AuthService, HuaweiConfigService],
})
export class AuthModule {}
