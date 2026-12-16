import React from 'react';
import { MapPin, DollarSign, Calendar } from 'lucide-react';

interface CardMetaProps {
  location: string;
  salary?: string;
  appliedDate?: string;
}

export const CardMeta: React.FC<CardMetaProps> = ({
  location,
  salary,
  appliedDate,
}) => {
  const formattedDate = appliedDate
    ? new Date(appliedDate).toLocaleDateString('uk-UA', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : null;

  return (
    <div className="flex flex-wrap gap-1.5 text-xs text-slate-600">
      <span className="inline-flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md">
        <MapPin className="w-3 h-3 text-slate-500" />
        {location}
      </span>

      {salary && (
        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 font-medium px-2 py-1 rounded-md">
          <DollarSign className="w-3 h-3" />
          {salary}
        </span>
      )}

      {formattedDate && (
        <span className="inline-flex items-center gap-1 bg-slate-50 text-slate-500 px-2 py-1 rounded-md border border-slate-100">
          <Calendar className="w-3 h-3" />
          {formattedDate}
        </span>
      )}
    </div>
  );
};
