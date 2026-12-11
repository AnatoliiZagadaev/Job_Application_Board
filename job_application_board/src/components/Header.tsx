import React from 'react';
import { Briefcase, Plus } from 'lucide-react';

interface HeaderProps {
  totalCount: number;
  onAddClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ totalCount, onAddClick }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-left flex items-center justify-between ">
        <div className="flex items-center gap-2.5">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Job Application Board</h1>
            <p className="text-xs text-slate-500">Total reviews: {totalCount}</p>
          </div>
        </div>

        {onAddClick && (
          <button
            onClick={onAddClick}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
           Post a job opening
          </button>
        )}
      </div>
    </header>
  );
};
