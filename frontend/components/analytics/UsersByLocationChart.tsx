//CW/frontend/components/analytics/UsersByLocationChart.tsx

'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { twMerge } from 'tailwind-merge';

interface LocationData {
  city?: string;
  country?: string;
  users: number;
}

interface UsersByLocationChartProps {
  data: LocationData[];
  type: 'city' | 'country';
  title?: string;
  className?: string;
}

export function UsersByLocationChart({ data, type, title, className }: UsersByLocationChartProps) {
  const dataKey = type === 'city' ? 'city' : 'country';
  const displayTitle = title || `Active Users by ${type === 'city' ? 'City' : 'Country'}`;

  const COLORS = ['#8b5cf6', '#ef4444', '#22d3ee', '#f59e0b', '#b91c1c', '#3b82f6', '#10b981', '#6366f1', '#ec4899', '#84cc16'];

  return (
    <div className={twMerge('bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors', className)}>
      <div className="mb-6">
          <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium flex items-center gap-2">
            <span className="p-1 bg-purple-100 dark:bg-purple-900/30 rounded text-purple-600 dark:text-purple-400">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
            </span>
            {displayTitle}
          </h3>
          <p className="text-xs text-gray-400 mt-1">Unique, yesterday</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 h-[300px]">
        {/* Legend / List */}
        <div className="w-full md:w-1/3 overflow-y-auto pr-2 custom-scrollbar">
            <div className="flex justify-between text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 border-b border-gray-100 dark:border-gray-700 pb-2">
                <span>Metric</span>
                <span>Value</span>
            </div>
            {data.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-gray-700/50 last:border-0">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                        <span className="text-sm text-gray-600 dark:text-gray-300 truncate max-w-[100px]">{item[dataKey]}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{item.users}</span>
                </div>
            ))}
        </div>

        {/* Chart */}
        <div className="w-full md:w-2/3 h-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" className="dark:opacity-10" />
                <XAxis type="number" hide />
                <YAxis 
                    type="category" 
                    dataKey={dataKey} 
                    width={80} 
                    tick={{ fontSize: 11, fill: '#6B7280' }} 
                    tickLine={false}
                    axisLine={false}
                />
                <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ 
                        borderRadius: '8px', 
                        border: 'none', 
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                        backgroundColor: '#fff',
                        color: '#111'
                    }}
                />
                <Bar dataKey="users" radius={[0, 4, 4, 0]} barSize={12}>
                    {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
