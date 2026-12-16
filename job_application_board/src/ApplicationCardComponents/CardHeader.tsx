import React from 'react';
import { ExternalLink, Trash2, GripVertical } from 'lucide-react';

interface CardHeaderProps {
  position: string;
  company: string;
  jobUrl?: string;
  onDelete: () => void;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  position,
  company,
  jobUrl,
  onDelete,
}) => (
  <div className="flex items-start justify-between gap-2">
    <div className="flex items-start gap-1.5">
      <GripVertical className="w-4 h-4 text-slate-300 group-hover:text-slate-500 mt-0.5 shrink-0 transition-colors" />
      <div>
        <div className="flex items-center gap-1.5">
          <h4 className="font-semibold text-slate-800 text-sm leading-snug">
            {position}
          </h4>
          {jobUrl && (
            <a
              href={jobUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Open job posting"
              className="text-slate-400 hover:text-indigo-600 transition-colors shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
        <p className="text-indigo-600 font-medium text-xs mt-0.5">{company}</p>
      </div>
    </div>

    <button
      type="button"
      onClick={onDelete}
      title="Delete application"
      className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors shrink-0"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  </div>
);
