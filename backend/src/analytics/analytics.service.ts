//CW/backend/src/analytics/analytics.service.ts

import { Injectable, Inject } from '@nestjs/common';
import { GoogleAnalyticsService } from './providers/google-analytics.service';
import { MixpanelService } from './providers/mixpanel.service';
import { AnalyticsResponseDto } from './dto/analytics-response.dto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly googleService: GoogleAnalyticsService,
    private readonly mixpanelService: MixpanelService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async getGoogleAnalytics(): Promise<AnalyticsResponseDto> {
    const cacheKey = 'google_analytics_data';
    const cachedData = await this.cacheManager.get<AnalyticsResponseDto>(cacheKey);
    
    if (cachedData) {
      return cachedData;
    }

    const data = await this.googleService.getAnalyticsData();
    await this.cacheManager.set(cacheKey, data);
    return data;
  }

  async getMixpanelAnalytics(): Promise<AnalyticsResponseDto> {
    const cacheKey = 'mixpanel_analytics_data';
    const cachedData = await this.cacheManager.get<AnalyticsResponseDto>(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    const data = await this.mixpanelService.getAnalyticsData();
    await this.cacheManager.set(cacheKey, data);
    return data;
  }
}
