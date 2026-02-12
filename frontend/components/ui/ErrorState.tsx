//CW/frontend/components/ui/ErrorState.tsx

import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({ message = 'Something went wrong', onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-red-50 rounded-lg border border-red-100 text-red-600">
      <AlertCircle className="w-8 h-8 mb-2" />
      <p className="text-sm font-medium">{message}</p>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="mt-3 px-4 py-2 bg-white text-red-600 border border-red-200 rounded-md text-sm hover:bg-red-50 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
