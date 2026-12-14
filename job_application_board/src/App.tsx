
import './App.css';
import  { useState } from 'react';
import { useApplications } from './hooks/useApplications';
import { useApplicationFilters } from './hooks/useApplicationFilters';
import { Header } from './components/Header';
import { FilterBar } from './filters/FilterBar';
import { BoardSkeleton, BoardError, ErrorToast } from './BoardError/BoardStates';
import { KanbanBoard } from './components/KanbanBord';
import { AddApplicationModal } from './components/AddApplicationModal';

export default function App() {
  const {
    applications,
    loading,
    error,
    actionError,
    reload,
    addApplication,
    changeStatus,
    removeApplication,
  } = useApplications();

  const {
    searchQuery,
    setSearchQuery,
    workMode,
    setWorkMode,
    filteredApplications,
  } = useApplicationFilters(applications);

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        totalCount={applications.length}
        onAddClick={() => setIsModalOpen(true)}
      />

      <ErrorToast message={actionError} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {loading && <BoardSkeleton />}

        {!loading && error && <BoardError message={error} onRetry={reload} />}

        {!loading && !error && (
          <>
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              workMode={workMode}
              onWorkModeChange={setWorkMode}
              filteredCount={filteredApplications.length}
              totalCount={applications.length}
            />
            <KanbanBoard
              applications={filteredApplications}
              onStatusChange={changeStatus}
              onDelete={removeApplication}
            />
          </>
        )}
      </main>

      {isModalOpen && (
        <AddApplicationModal
          onClose={() => setIsModalOpen(false)}
          onAdd={addApplication}
        />
      )}
    </div>
  );
}

