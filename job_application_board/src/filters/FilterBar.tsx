import React from 'react';
import { Search, X } from 'lucide-react';
import type{ WorkModeFilter } from '../types/application';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  workMode: WorkModeFilter;
  onWorkModeChange: (mode: WorkModeFilter) => void;
  filteredCount: number;
  totalCount: number;
}

const MODES: { id: WorkModeFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'remote', label: 'Remote' },
  { id: 'hybrid', label: 'Hybrid' },
  { id: 'onsite', label: 'On-site' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  workMode,
  onWorkModeChange,
  filteredCount,
  totalCount,
}) => {
  return (
    <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
      <div className="relative flex-1 max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by company or position..."
          className="w-full pl-9 pr-8 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3">
        <div className="flex items-center bg-slate-100 p-1 rounded-lg">
          {MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onWorkModeChange(mode.id)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                workMode === mode.id
                  ? 'bg-white text-indigo-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 hidden md:inline">
          Showing <strong className="text-slate-800">{filteredCount}</strong> of {totalCount}
        </span>
      </div>
    </div>
  );
};
