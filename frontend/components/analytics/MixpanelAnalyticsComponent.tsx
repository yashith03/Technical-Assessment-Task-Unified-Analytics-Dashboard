//CW/frontend/components/analytics/MixpanelAnalyticsComponent.tsx

'use client';

import { useState, useEffect } from 'react';
import { analyticsService, AnalyticsResponse } from '../../services/analytics.service';
import { MetricCard } from '../cards/MetricCard';
import { LineChart } from '../charts/LineChart';
import { HorizontalBarChart } from '../charts/HorizontalBarChart';
import { Loader } from '../ui/Loader';
import { ErrorState } from '../ui/ErrorState';

export function MixpanelAnalyticsComponent() {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (process.env.NEXT_PUBLIC_MIXPANEL_TOKEN === 'YOUR_MIXPANEL_TOKEN_HERE') {
        setError('Mixpanel Token is not configured. Please update your .env file.');
        setLoading(false);
        return;
      }

      const result = await analyticsService.fetchMixpanelAnalytics();
      setData(result);
    } catch (err) {
        // Since Mixpanel might not be configured, we can show a specific message or just generic error
      setError('Failed to load Mixpanel data. Check API configuration.');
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
            className="border-l-4 border-l-purple-500"
            subtitle=""
        />
        <MetricCard 
            title="Active Today"
            value={data.activeToday}
            label="users today"
            className="border-l-4 border-l-indigo-500"
        />
        <MetricCard 
            title="Weekly Total"
            value={data.weeklyTotal}
            label="active users (7 days)"
            percentageChange={data.weeklyChangePercent}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        { /* Mixpanel often yields event data that is best shown in Line Charts if available */ }
         <div className="col-span-1 md:col-span-2">
            <LineChart 
            data={data.hourlyData} 
            xKey="date"
            yKey="users"
            title="Activity Trends" 
            subtitle="Events over time"
            />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HorizontalBarChart 
          data={data.byCity} 
          labelKey="city"
          valueKey="users"
          title="Top Cities"
          subtitle="Users by city"
        />
        <HorizontalBarChart 
          data={data.byCountry} 
          labelKey="country"
          valueKey="users"
          title="Top Countries"
          subtitle="Users by country"
        />
      </div>
    </div>
  );
}
