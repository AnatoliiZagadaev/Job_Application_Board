import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type{ ApplicationStatus } from '../types/application';

interface CardActionsProps {
  currentStatus: ApplicationStatus;
  onStatusChange: (newStatus: ApplicationStatus) => void;
}

const STATUS_ORDER: ApplicationStatus[] = ['wishlist', 'applied', 'interview', 'offer'];

export const CardActions: React.FC<CardActionsProps> = ({
  currentStatus,
  onStatusChange,
}) => {
  const currentIndex = STATUS_ORDER.indexOf(currentStatus);
  const prevStatus = currentIndex > 0 ? STATUS_ORDER[currentIndex - 1] : null;
  const nextStatus =
    currentIndex < STATUS_ORDER.length - 1 ? STATUS_ORDER[currentIndex + 1] : null;

  return (
    <div className="pt-2.5 mt-auto border-t border-slate-100 flex items-center justify-between gap-2">
      <button
        type="button"
        disabled={!prevStatus}
        onClick={() => prevStatus && onStatusChange(prevStatus)}
        className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-30 disabled:pointer-events-none transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Назад
      </button>

      <button
        type="button"
        disabled={!nextStatus}
        onClick={() => nextStatus && onStatusChange(nextStatus)}
        className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
      >
        Далі
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
