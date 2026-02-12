//CW/backend/src/analytics/analytics.controller.ts

import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsResponseDto } from './dto/analytics-response.dto';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('google')
  async getGoogleAnalytics(): Promise<AnalyticsResponseDto> {
    return this.analyticsService.getGoogleAnalytics();
  }

  @Get('mixpanel')
  async getMixpanelAnalytics(): Promise<AnalyticsResponseDto> {
    return this.analyticsService.getMixpanelAnalytics();
  }
}
