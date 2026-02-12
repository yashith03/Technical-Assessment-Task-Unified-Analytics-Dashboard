//CW/frontend/components/analytics/AnalyticsCard.tsx

import { LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface AnalyticsCardProps {
  title: string;
  value: number | string;
  icon?: LucideIcon;
  className?: string;
  loading?: boolean;
}

export function AnalyticsCard({ title, value, icon: Icon, className, loading }: AnalyticsCardProps) {
  return (
    <div className={twMerge('bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between transition-colors', className)}>
      <div>
        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{title}</h3>
        {loading ? (
           <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
        ) : (
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
        )}
      </div>
      {Icon && (
        <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
          <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
      )}
    </div>
  );
}
