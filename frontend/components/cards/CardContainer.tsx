//CW/frontend/components/cards/CardContainer.tsx

'use client';

import { twMerge } from 'tailwind-merge';

interface CardContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContainer({ children, className }: CardContainerProps) {
  return (
    <div className={twMerge('bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors', className)}>
      {children}
    </div>
  );
}
