import React from 'react';
import type{ ApplicationStatus, JobApplication } from '../types/application';
import { CardHeader } from '../ApplicationCardComponents/CardHeader';
import { CardMeta } from '../ApplicationCardComponents/CardMeta';
import { CardActions } from '../ApplicationCardComponents/CardActions';

interface ApplicationCardProps {
  application: JobApplication;
  isDragging: boolean;
  onStatusChange: (id: string, newStatus: ApplicationStatus) => void;
  onDelete: (id: string) => void;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
}

export const ApplicationCard: React.FC<ApplicationCardProps> = ({
  application,
  isDragging,
  onStatusChange,
  onDelete,
  onDragStart,
  onDragEnd,
}) => {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(application.id)}
      onDragEnd={onDragEnd}
      className={`group  text-left bg-white p-4 rounded-xl border transition-all flex flex-col gap-3 cursor-grab active:cursor-grabbing ${
        isDragging
          ? 'opacity-40 border-indigo-400 scale-[0.98] shadow-none'
          : 'shadow-2xs border-slate-200 hover:border-indigo-300 hover:shadow-md'
      }`}
    >
      <CardHeader
        position={application.position}
        company={application.company}
        jobUrl={application.jobUrl}
        onDelete={() => onDelete(application.id)}
      />

      <CardMeta
        location={application.location}
        salary={application.salary}
        appliedDate={application.appliedDate}
      />

      <CardActions
        currentStatus={application.status}
        onStatusChange={(newStatus) => onStatusChange(application.id, newStatus)}
      />
    </div>
  );
};

