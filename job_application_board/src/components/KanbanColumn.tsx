import React from 'react';
import type { ApplicationStatus, JobApplication } from '../types/application';
import { ApplicationCard } from '../components/AplicationCard';

interface KanbanColumnProps {
  title: string;
  status: ApplicationStatus;
  accentColor: string;
  applications: JobApplication[];
  onStatusChange: (id: string, newStatus: ApplicationStatus) => void;
  onDelete: (id: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  accentColor,
  applications,
  onStatusChange,
  onDelete,
}) => {
  return (
    <section className="flex flex-col bg-slate-100/90 rounded-2xl p-3.5 min-h-[540px] border border-slate-200/70">
      {/* Заголовок колонки + лічильник */}
      <div className="flex items-center justify-between mb-3.5 px-1">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${accentColor}`} />
          <h3 className="font-bold text-slate-700 text-sm tracking-wide">{title}</h3>
        </div>
        <span className="text-xs font-semibold bg-white text-slate-700 px-2.5 py-0.5 rounded-full shadow-xs border border-slate-200/60">
          {applications.length}
        </span>
      </div>

      {/* Список карток */}
      <div className="flex flex-col gap-3 flex-1">
        {applications.map((app) => (
          <ApplicationCard
            key={app.id}
            application={app}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))}

        {applications.length === 0 && (
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl p-6 text-center">
            <p className="text-xs text-slate-400">It’s empty at this stage.</p>
          </div>
        )}
      </div>
    </section>
  );
};
