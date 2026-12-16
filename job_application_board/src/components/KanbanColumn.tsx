import React from 'react';
import type { ApplicationStatus, JobApplication } from '../types/application';
import { ApplicationCard } from '../components/AplicationCard';
import type{ KanbanDndContext } from '../hooks/useKanbanDragAndDrop';


interface KanbanColumnProps {
  title: string;
  status: ApplicationStatus;
  accentColor: string;
  applications: JobApplication[];
  dnd: KanbanDndContext;
  onStatusChange: (id: string, newStatus: ApplicationStatus) => void;
  onDelete: (id: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  status,
  accentColor,
  applications,
  dnd,
  onStatusChange,
  onDelete,
}) => {
  const isDropTarget = dnd.activeDropColumn === status;

  return (
    <section
      onDragOver={(e) => dnd.onDragOver(e, status)}
      onDragLeave={dnd.onDragLeave}
      onDrop={(e) => dnd.onDrop(e, status)}
      className={`flex flex-col rounded-2xl p-3.5 min-h-[540px] border-2 transition-colors ${
        isDropTarget
          ? 'bg-indigo-50/70 border-indigo-400 border-dashed'
          : 'bg-slate-100/90 border-slate-200/70'
      }`}
    >
      <div className="flex items-center justify-between mb-3.5 px-1">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${accentColor}`} />
          <h3 className="font-bold text-slate-700 text-sm tracking-wide">{title}</h3>
        </div>
        <span className="text-xs font-semibold bg-white text-slate-700 px-2.5 py-0.5 rounded-full shadow-2xs border border-slate-200/60">
          {applications.length}
        </span>
      </div>

      <div className="flex flex-col gap-3 flex-1">
        {applications.map((app) => (
          <ApplicationCard
            key={app.id}
            application={app}
            isDragging={dnd.draggedId === app.id}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
            onDragStart={dnd.onDragStart}
            onDragEnd={dnd.onDragEnd}
          />
        ))}

        {applications.length === 0 && (
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl p-6 text-center">
            <p className="text-xs text-slate-400">
              {isDropTarget ? 'Відпустіть, щоб перемістити сюди' : 'Перетягніть картку сюди'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
