import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export const BoardSkeleton: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {Array.from({ length: 4 }).map((_, index) => (
      <div
        key={index}
        className="bg-slate-200/70 h-[540px] rounded-2xl animate-pulse"
      />
    ))}
  </div>
);

interface BoardErrorProps {
  message: string;
  onRetry: () => void;
}

export const BoardError: React.FC<BoardErrorProps> = ({ message, onRetry }) => (
  <div className="max-w-md mx-auto mt-12 bg-white border border-red-200 rounded-2xl p-8 text-center shadow-xs">
    <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
    <h2 className="font-bold text-slate-800 text-base mb-1">Connection error</h2>
    <p className="text-sm text-slate-500 mb-5">{message}</p>
    <button
      onClick={onRetry}
      className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
    >
      <RefreshCw className="w-4 h-4" />
      Try again...
    </button>
  </div>
);

export const ErrorToast: React.FC<{ message: string | null }> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-5 right-5 bg-red-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm z-50">
      <AlertCircle className="w-4 h-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
};
