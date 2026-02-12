//CW/frontend/components/analytics/GoogleAnalyticsComponent.tsx

'use client';

import { useState, useEffect } from 'react';
import { analyticsService, AnalyticsResponse } from '../../services/analytics.service';
import { MetricCard } from '../cards/MetricCard';
import { LineChart } from '../charts/LineChart';
import { HorizontalBarChart } from '../charts/HorizontalBarChart';
import { Loader } from '../ui/Loader';
import { ErrorState } from '../ui/ErrorState';

export function GoogleAnalyticsComponent() {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GA_ID.includes('YOUR_')) {
        setError('Google Analytics Tag ID is not configured properly in .env.');
        setLoading(false);
        return;
      }

      const result = await analyticsService.fetchGoogleAnalytics();
      setData(result);
    } catch (err) {
      setError('Failed to load Google Analytics data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={fetchData} />;
  if (!data) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Row: Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard 
            title="Active Now"
            value={data.activeNow}
            label="users right now"
            className="border-l-4 border-l-green-500"
        />
        <MetricCard 
            title="Active Today"
            value={data.activeToday}
            label="users today"
            className="border-l-4 border-l-blue-500"
        />
        <MetricCard 
            title="Weekly Total"
            value={data.weeklyTotal}
            label="active users (7 days)"
            percentageChange={data.weeklyChangePercent}
        />
      </div>

      {/* Middle Row: Hourly Chart */}
      <div className="grid grid-cols-1">
        <LineChart 
          data={data.hourlyData} 
          xKey="date"
          yKey="users"
          title="Hourly Activity - Today" 
          subtitle="Active users by hour"
        />
      </div>

      {/* Bottom Row: Location Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HorizontalBarChart 
          data={data.byCity} 
          labelKey="city"
          valueKey="users"
          title="Top Cities"
          subtitle="Active users by city (7 days)"
        />
        <HorizontalBarChart 
          data={data.byCountry} 
          labelKey="country"
          valueKey="users"
          title="Top Countries"
          subtitle="Active users by country (7 days)"
        />
      </div>
    </div>
  );
}
