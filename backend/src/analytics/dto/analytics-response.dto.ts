//CW/backend/src/analytics/dto/analytics-response.dto.ts

export interface LocationData {
  city?: string;
  country?: string;
  users: number;
}

export interface TrendData {
  date: string;
  users: number;
}

export class AnalyticsResponseDto {
  activeNow: number;
  activeToday: number;
  weeklyTotal: number;
  weeklyChangePercent: number;
  byCity: LocationData[];
  byCountry: LocationData[];
  hourlyData: TrendData[];
}
