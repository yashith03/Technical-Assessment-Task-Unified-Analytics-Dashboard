//CW/frontend/components/cards/MetricCard.tsx

'use client';

import { twMerge } from 'tailwind-merge';
import { CardContainer } from './CardContainer';

interface MetricCardProps {
  value: number | string;
  label?: string; // made optional to match previous usage in some places if needed, but keeping primarily required
  percentageChange?: number;
  title: string;
  className?: string;
  subtitle?: string; // Adding subtitle prop if needed for future
}

export function MetricCard({ value, label, percentageChange, title, className, subtitle }: MetricCardProps) {
  return (
    <CardContainer className={twMerge("flex flex-col justify-center items-center text-center", className)}>
      <div className="mb-2 flex items-center gap-2">
         <span className="w-2 h-2 bg-blue-500 rounded-sm"></span>
         <h3 className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wider">{title}</h3>
      </div>
      
      <div className="my-2">
         <p className="text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">{value}</p>
         {label && <p className="text-sm text-gray-400 mt-1">{label}</p>}
         {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
      </div>

      {percentageChange !== undefined && (
        <div className="mt-4 px-3 py-1 bg-orange-50 dark:bg-orange-900/20 rounded-full flex items-center gap-1">
            <span className={twMerge("text-sm font-bold", percentageChange >= 0 ? "text-green-500 dark:text-green-400" : "text-red-500 dark:text-red-400")}>
                {percentageChange > 0 ? '+' : ''}{percentageChange}%
            </span>
            <span className="text-xs text-gray-400">vs last week</span>
        </div>
      )}
    </CardContainer>
  );
}
