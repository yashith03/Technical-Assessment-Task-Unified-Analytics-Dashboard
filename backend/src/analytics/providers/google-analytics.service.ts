//CW/backend/src/analytics/providers/google-analytics.service.ts

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BetaAnalyticsDataClient } from '@google-analytics/data';
import { AnalyticsResponseDto } from '../dto/analytics-response.dto';

@Injectable()
export class GoogleAnalyticsService {
  private client: BetaAnalyticsDataClient;
  private propertyId: string;
  private readonly logger = new Logger(GoogleAnalyticsService.name);

  constructor(private configService: ConfigService) {
    const analyticsConfig = this.configService.get('analytics.google');
    this.propertyId = analyticsConfig.propertyId;

    const privateKeyRaw = analyticsConfig.privateKey;
    const clientEmail = analyticsConfig.clientEmail;

    if (!clientEmail || !privateKeyRaw) {
      this.logger.warn('Google Analytics credentials missing. Analytics will not work.');
    } else {
        try {
          const privateKey = this.formatPrivateKey(privateKeyRaw);

          // Debug logging (securely)
          this.logger.log(`Initializing GA with Property ID: ${this.propertyId}`);
          this.logger.log(`Client Email: ${clientEmail}`);
          this.logger.log(`Private Key Length: ${privateKey.length}`);
          this.logger.log(`Private Key Preview: ${privateKey.substring(0, 40)}...`);

          this.client = new BetaAnalyticsDataClient({
            credentials: {
              client_email: clientEmail,
              private_key: privateKey,
            },
          });
          this.logger.log('Google Analytics client initialized.');
        } catch (e) {
          this.logger.error('Failed to initialize Google Analytics client', e);
        }
    }
  }

  private formatPrivateKey(key: string): string {
    if (!key) return key;

    let k = key.trim();

    // 1. Remove surrounding quotes if present
    if (k.startsWith('"') && k.endsWith('"')) {
      k = k.slice(1, -1);
    } else if (k.startsWith("'") && k.endsWith("'")) {
       k = k.slice(1, -1);
    }
    
    // 2. Unescape literal \n
    // This is necessary if the key was provided as a string with literal \n characters in .env
    k = k.replace(/\\n/g, '\n');

    const header = '-----BEGIN PRIVATE KEY-----';
    const footer = '-----END PRIVATE KEY-----';

    // 3. Robust reconstruction
    // Extract everything between headers (or just the whole thing if headers missing)
    let body = k;
    if (k.includes(header)) body = body.split(header)[1];
    if (body.includes(footer)) body = body.split(footer)[0];
    
    // Clean ALL non-base64 characters (whitespace, newlines, and literal backslashes like \I)
    // Valid Base64: A-Z, a-z, 0-9, +, /, =
    body = body.replace(/[^A-Za-z0-9+/=]/g, '');
    
    // Reconstruct with 64-char chunks (strict PEM format required by some OpenSSL/Node versions)
    const chunks = body.match(/.{1,64}/g) || [];
    const formatted = `${header}\n${chunks.join('\n')}\n${footer}\n`;

    return formatted;
  }

  async getAnalyticsData(): Promise<AnalyticsResponseDto> {
    if (!this.client) {
        throw new Error('Google Analytics client not initialized');
    }

    try {
      // 1. Realtime Active Users
      const [activeNow] = await this.client.runRealtimeReport({
        property: `properties/${this.propertyId}`,
        metrics: [{ name: 'activeUsers' }],
        minuteRanges: [{ name: '0-29 minutes ago', startMinutesAgo: 29, endMinutesAgo: 0 }],
      });

      // 2. Active Users Today
      const [totalTodayReport] = await this.client.runReport({
          property: `properties/${this.propertyId}`,
          dateRanges: [{ startDate: 'today', endDate: 'today' }],
          metrics: [{ name: 'activeUsers' }],
       });

      // 3. Active Users Past Week (7 days ago to today)
      const [weeklyReport] = await this.client.runReport({
        property: `properties/${this.propertyId}`,
        dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
        metrics: [{ name: 'activeUsers' }],
      });

      // 3.b Previous Week for Comparison (14 days ago to 8 days ago)
      const [previousWeeklyReport] = await this.client.runReport({
        property: `properties/${this.propertyId}`,
        dateRanges: [{ startDate: '14daysAgo', endDate: '8daysAgo' }],
        metrics: [{ name: 'activeUsers' }],
      });

      // 4. City Breakdown (Top 20, Sorted) - Expanded range for better data
      const [cityReport] = await this.client.runReport({
          property: `properties/${this.propertyId}`,
          dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
          metrics: [{ name: 'activeUsers' }],
          dimensions: [{ name: 'city' }],
          limit: 20,
          orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
      });

      // 5. Country Breakdown (Top 20, Sorted) - Expanded range for better data
      const [countryReport] = await this.client.runReport({
          property: `properties/${this.propertyId}`,
          dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
          metrics: [{ name: 'activeUsers' }],
          dimensions: [{ name: 'country' }],
          limit: 20,
          orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
      });

      // 6. Hourly Data for Today
      const [hourlyReport] = await this.client.runReport({
        property: `properties/${this.propertyId}`,
        dateRanges: [{ startDate: 'today', endDate: 'today' }],
        metrics: [{ name: 'activeUsers' }],
        dimensions: [{ name: 'hour' }],
        orderBys: [{ dimension: { dimensionName: 'hour' }, desc: false }],
      });

      const activeUsersNow = parseInt(activeNow.rows?.[0]?.metricValues?.[0]?.value || '0', 10);
      const activeUsersToday = parseInt(totalTodayReport.rows?.[0]?.metricValues?.[0]?.value || '0', 10);
      const activeUsersWeekly = parseInt(weeklyReport.rows?.[0]?.metricValues?.[0]?.value || '0', 10);
      const activeUsersPrevWeekly = parseInt(previousWeeklyReport.rows?.[0]?.metricValues?.[0]?.value || '0', 10);

      this.logger.log(`GA Data Fetched: Now=${activeUsersNow}, Today=${activeUsersToday}, Weekly=${activeUsersWeekly}`);
      
      if (cityReport.rows?.length) {
        this.logger.log(`Top City: ${cityReport.rows[0].dimensionValues?.[0]?.value} (${cityReport.rows[0].metricValues?.[0]?.value} users)`);
      } else {
        this.logger.warn('No city data returned from GA');
      }

      // Calculate percentage change
      let weeklyChangePercent = 0;
      if (activeUsersPrevWeekly > 0) {
        weeklyChangePercent = ((activeUsersWeekly - activeUsersPrevWeekly) / activeUsersPrevWeekly) * 100;
      } else if (activeUsersWeekly > 0) {
        weeklyChangePercent = 100; // 0 to something is 100% growth (effectively infinite but capped for UI)
      }

      return {
        activeNow: activeUsersNow,
        activeToday: activeUsersToday,
        weeklyTotal: activeUsersWeekly,
        weeklyChangePercent: parseFloat(weeklyChangePercent.toFixed(2)),
        byCity: cityReport.rows?.map(row => ({
          city: row.dimensionValues?.[0]?.value || '(not set)',
          users: parseInt(row.metricValues?.[0]?.value || '0', 10),
        })) || [],
        byCountry: countryReport.rows?.map(row => ({
          country: row.dimensionValues?.[0]?.value || '(not set)',
          users: parseInt(row.metricValues?.[0]?.value || '0', 10),
        })) || [],
        hourlyData: hourlyReport.rows?.map(row => ({
          date: `${row.dimensionValues?.[0]?.value}:00`,
          users: parseInt(row.metricValues?.[0]?.value || '0', 10),
        })) || [],
      };

    } catch (error) {
      this.logger.error(`Failed to fetch GA data: ${error.message}`, error.stack);
      throw error; // Re-throw to allow frontend to handle error state
    }
  }
}
