import { useState, useCallback } from 'react';
import type{ ApplicationStatus } from '../types/application';

export interface KanbanDndContext {
  draggedId: string | null;
  activeDropColumn: ApplicationStatus | null;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDragOver: (e: React.DragEvent, status: ApplicationStatus) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent, status: ApplicationStatus) => void;
}

export const useKanbanDragAndDrop = (
  onMoveCard: (id: string, newStatus: ApplicationStatus) => void
): KanbanDndContext => {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [activeDropColumn, setActiveDropColumn] = useState<ApplicationStatus | null>(null);

  const onDragStart = useCallback((id: string) => {
    setDraggedId(id);
  }, []);

  const onDragEnd = useCallback(() => {
    setDraggedId(null);
    setActiveDropColumn(null);
  }, []);

  const onDragOver = useCallback(
    (e: React.DragEvent, status: ApplicationStatus) => {
      e.preventDefault();
      if (activeDropColumn !== status) {
        setActiveDropColumn(status);
      }
    },
    [activeDropColumn]
  );

  const onDragLeave = useCallback(() => {
    setActiveDropColumn(null);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent, targetStatus: ApplicationStatus) => {
      e.preventDefault();
      if (draggedId) {
        onMoveCard(draggedId, targetStatus);
      }
      setDraggedId(null);
      setActiveDropColumn(null);
    },
    [draggedId, onMoveCard]
  );

  return {
    draggedId,
    activeDropColumn,
    onDragStart,
    onDragEnd,
    onDragOver,
    onDragLeave,
    onDrop,
  };
};

