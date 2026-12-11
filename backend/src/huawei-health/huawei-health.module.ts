import { Module } from '@nestjs/common';
import { HuaweiConfigService } from '../config/huawei.config.js';
import { HuaweiHealthClient } from './huawei-health.client.js';
import { HuaweiHealthController } from './huawei-health.controller.js';
import { HuaweiHealthService } from './huawei-health.service.js';

@Module({
  controllers: [HuaweiHealthController],
  providers: [HuaweiConfigService, HuaweiHealthClient, HuaweiHealthService],
})
export class HuaweiHealthModule {}
