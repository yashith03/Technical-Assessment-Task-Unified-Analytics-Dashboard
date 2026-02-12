//CW/frontend/components/analytics/AnalyticsDashboard.tsx

'use client';

import { useState } from 'react';
import { GoogleAnalyticsComponent } from './GoogleAnalyticsComponent';
import { MixpanelAnalyticsComponent } from './MixpanelAnalyticsComponent';
import { clsx } from 'clsx';
import { LayoutDashboard, BarChart2 } from 'lucide-react';

import { ThemeToggle } from '../ui/ThemeToggle';

type Provider = 'google' | 'mixpanel';

export function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState<Provider>('google');

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Analytics Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Real-time insights from your analytics providers.</p>
        </div>
        <div className="relative">
             <ThemeToggle />
        </div>
      </header>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit mb-8 transition-colors">
        <button
          onClick={() => setActiveTab('google')}
          className={clsx(
            'flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors',
            activeTab === 'google' 
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
          )}
        >
          <LayoutDashboard className="w-4 h-4 mr-2" />
          Google Analytics
        </button>
        <button
          onClick={() => setActiveTab('mixpanel')}
          className={clsx(
            'flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors',
            activeTab === 'mixpanel' 
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
          )}
        >
          <BarChart2 className="w-4 h-4 mr-2" />
          Mixpanel
        </button>
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 min-h-[500px] transition-colors">
        {activeTab === 'google' ? <GoogleAnalyticsComponent /> : <MixpanelAnalyticsComponent />}
      </div>
    </div>
  );
}
