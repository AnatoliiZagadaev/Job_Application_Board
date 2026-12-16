import React from 'react';
import type { ApplicationStatus, JobApplication } from '../types/application';
import { useKanbanDragAndDrop } from '../hooks/useKanbanDragAndDrop';
import { KanbanColumn } from './KanbanColumn';

interface ColumnConfig {
  status: ApplicationStatus;
  title: string;
  accentColor: string;
}

const COLUMNS: ColumnConfig[] = [
  { status: 'wishlist', title: 'Wishlist', accentColor: 'bg-slate-400' },
  { status: 'applied', title: 'Applied', accentColor: 'bg-blue-500' },
  { status: 'interview', title: 'Interview', accentColor: 'bg-amber-500' },
  { status: 'offer', title: 'Offer', accentColor: 'bg-emerald-500' },
];

interface KanbanBoardProps {
  applications: JobApplication[];
  onStatusChange: (id: string, newStatus: ApplicationStatus) => void;
  onDelete: (id: string) => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  applications,
  onStatusChange,
  onDelete,
}) => {
  const dnd = useKanbanDragAndDrop(onStatusChange);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
      {COLUMNS.map((col) => (
        <KanbanColumn
          key={col.status}
          title={col.title}
          status={col.status}
          accentColor={col.accentColor}
          applications={applications.filter((app) => app.status === col.status)}
          dnd={dnd}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

