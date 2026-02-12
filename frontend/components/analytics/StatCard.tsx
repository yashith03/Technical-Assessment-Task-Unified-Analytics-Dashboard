//CW/frontend/components/analytics/StatCard.tsx

'use client';

import { twMerge } from 'tailwind-merge';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  growth?: number;
  className?: string;
}

export function StatCard({ title, value, subtitle, growth, className }: StatCardProps) {
  return (
    <div className={twMerge('bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-center items-center text-center transition-colors', className)}>
      <div className="mb-2 flex items-center gap-2">
         <span className="w-2 h-2 bg-blue-500 rounded-sm"></span>
         <h3 className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">{title}</h3>
      </div>
      
      <div className="my-2">
         <p className="text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">{value}</p>
         {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
      </div>

      {growth !== undefined && (
        <div className="mt-4 px-3 py-1 bg-orange-50 dark:bg-orange-900/20 rounded-full">
            <span className="text-orange-500 dark:text-orange-400 text-sm font-bold">
                {growth > 0 ? '+' : ''}{growth}%
            </span>
        </div>
      )}
    </div>
  );
}
