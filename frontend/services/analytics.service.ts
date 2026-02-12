//CW/frontend/services/analytics.service.ts

import axios from 'axios';

export interface LocationData {
  city?: string;
  country?: string;
  users: number;
}

export interface TrendData {
  date: string;
  users: number;
}

export interface AnalyticsResponse {
  activeNow: number;
  activeToday: number;
  weeklyTotal: number;
  weeklyChangePercent: number;
  byCity: LocationData[];
  byCountry: LocationData[];
  hourlyData: TrendData[];
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const analyticsService = {
  async fetchGoogleAnalytics(): Promise<AnalyticsResponse> {
    const response = await axios.get<AnalyticsResponse>(`${API_URL}/analytics/google`);
    return response.data;
  },

  async fetchMixpanelAnalytics(): Promise<AnalyticsResponse> {
    const response = await axios.get<AnalyticsResponse>(`${API_URL}/analytics/mixpanel`);
    return response.data;
  }
};
