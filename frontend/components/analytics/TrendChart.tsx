//CW/frontend/components/analytics/TrendChart.tsx

'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { twMerge } from 'tailwind-merge';

interface TrendData {
  date: string;
  users: number;
}

interface TrendChartProps {
  data: TrendData[];
  title: string;
  className?: string;
}

export function TrendChart({ data, title, className }: TrendChartProps) {
  return (
    <div className={twMerge('bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors', className)}>
      <div className="mb-4">
        <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium flex items-center gap-2">
           <span className="p-1 bg-purple-100 dark:bg-purple-900/30 rounded text-purple-600 dark:text-purple-400">
             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
           </span>
           {title}
        </h3>
        <p className="text-xs text-gray-400 mt-1">Linear, Unique, yesterday compared to previous day</p>
      </div>

      <div className="h-[200px] w-full">
         <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8884d8" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" className="dark:opacity-10" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#9CA3AF' }} 
                className="mt-2"
              />
              <YAxis hide />
              <Tooltip 
                 contentStyle={{ 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    backgroundColor: '#fff',
                    color: '#111'
                 }}
                 itemStyle={{ color: '#8884d8' }}
              />
              <Area 
                type="monotone" 
                dataKey="users" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorUsers)" 
              />
            </AreaChart>
         </ResponsiveContainer>
      </div>
    </div>
  );
}
