import React from 'react';
import {
  MapPin,
  DollarSign,
  Calendar,
  ExternalLink,
  Trash2,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import type { ApplicationStatus, JobApplication } from '../types/application';

interface ApplicationCardProps {
  application: JobApplication;
  onStatusChange: (id: string, newStatus: ApplicationStatus) => void;
  onDelete: (id: string) => void;
}

const STATUS_ORDER: ApplicationStatus[] = ['wishlist', 'applied', 'interview', 'offer'];

export const ApplicationCard: React.FC<ApplicationCardProps> = ({
  application,
  onStatusChange,
  onDelete,
}) => {
  const currentIndex = STATUS_ORDER.indexOf(application.status);
  const prevStatus = currentIndex > 0 ? STATUS_ORDER[currentIndex - 1] : null;
  const nextStatus =
    currentIndex < STATUS_ORDER.length - 1 ? STATUS_ORDER[currentIndex + 1] : null;

  const formattedDate = application.createdAt
    ? new Date(application.createdAt).toLocaleDateString('uk-UA', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : null;

  return (
    <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col gap-3">
      {/* Верхній блок: Посада, Компанія, Посилання та Видалення */}
      <div className="flex items-start justify-between text-left gap-2">
        <div>
          <div className="flex items-center gap-1.5">
            <h4 className="font-semibold text-slate-800 text-sm leading-snug">
              {application.position}
            </h4>
            {application.url && (
              <a
                href={application.url}
                target="_blank"
                rel="noopener noreferrer"
                title="Відкрити вакансію"
                className="text-slate-400 hover:text-indigo-600 transition-colors shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
          <p className="text-indigo-600 font-medium text-xs mt-0.5">{application.company}</p>
        </div>

        <button
          onClick={() => onDelete(application.id)}
          title="Видалити заявку"
          className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors shrink-0"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Деталі: Локація, Зарплата, Дата */}
      <div className="flex flex-wrap gap-1.5 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md">
          <MapPin className="w-3 h-3 text-slate-500" />
          {application.location}
        </span>

        {application.salary && (
          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 font-medium px-2 py-1 rounded-md">
            <DollarSign className="w-3 h-3" />
            {application.salary}
          </span>
        )}

        {formattedDate && (
          <span className="inline-flex items-center gap-1 bg-slate-50 text-slate-500 px-2 py-1 rounded-md border border-slate-100">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
        )}
      </div>

      {/* Навігація між етапами (<- / ->) */}
      <div className="pt-2.5 mt-auto border-t border-slate-100 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={!prevStatus}
          onClick={() => prevStatus && onStatusChange(application.id, prevStatus)}
          className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>

        <button
          type="button"
          disabled={!nextStatus}
          onClick={() => nextStatus && onStatusChange(application.id, nextStatus)}
          className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
         Further
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
