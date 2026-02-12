//CW/backend/src/analytics/analytics.module.ts

import { Module } from '@nestjs/common';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { GoogleAnalyticsService } from './providers/google-analytics.service';
import { MixpanelService } from './providers/mixpanel.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  controllers: [AnalyticsController],
  providers: [
    AnalyticsService,
    GoogleAnalyticsService,
    MixpanelService,
  ],
})
export class AnalyticsModule {}
