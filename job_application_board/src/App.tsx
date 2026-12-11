import React from 'react';
import { useApplications } from './hooks/useApplications';
import { Header } from './components/Header';
import { BoardSkeleton, BoardError, ErrorToast } from './BoardError/BoardStates';
import { KanbanBoard } from './components/KanbanBord';
import './App.css';

export default function App() {
  const {
    applications,
    loading,
    error,
    actionError,
    reload,
    changeStatus,
    removeApplication,
  } = useApplications();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header totalCount={applications.length} />

      <ErrorToast message={actionError} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {loading && <BoardSkeleton />}

        {!loading && error && <BoardError message={error} onRetry={reload} />}

        {!loading && !error && (
          <KanbanBoard
            applications={applications}
            onStatusChange={changeStatus}
            onDelete={removeApplication}
          />
        )}
      </main>
    </div>
  );
}

