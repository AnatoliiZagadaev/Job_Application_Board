import { useState, useEffect, useCallback } from 'react';
import type { ApplicationStatus, JobApplication, NewJobApplication } from '../types/application';
import {
  fetchApplications,
  createApplication,
  updateApplicationStatus,
  deleteApplication,
} from '../services/api';

export const useApplications = () => {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const showTemporaryError = useCallback((message: string) => {
    setActionError(message);
    setTimeout(() => setActionError(null), 4000);
  }, []);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchApplications();
      setApplications(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load the list of vacancies.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadApplications();
  }, [loadApplications]);

  const addApplication = async (newApp: NewJobApplication) => {
    try {
      const created = await createApplication(newApp);
      setApplications((prev) => [created, ...prev]);
    } catch (err) {
      showTemporaryError('Failed to add the job vacancy.');
      throw err;
    }
  };

  const changeStatus = async (id: string, newStatus: ApplicationStatus) => {
    const previous = [...applications];

    // Optimistic UI: оновлюємо миттєво
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );

    try {
      await updateApplicationStatus(id, newStatus);
    } catch {
      // Rollback у разі помилки мережі
      setApplications(previous);
      showTemporaryError('Failed to update status. Changes have been cancelled..');
    }
  };

  const removeApplication = async (id: string) => {
    const previous = [...applications];

    // Optimistic UI: видаляємо миттєво
    setApplications((prev) => prev.filter((app) => app.id !== id));

    try {
      await deleteApplication(id);
    } catch {
      // Rollback у разі помилки мережі
      setApplications(previous);
      showTemporaryError('Failed to delete the job vacancy.');
    }
  };

  return {
    applications,
    loading,
    error,
    actionError,
    reload: loadApplications,
    addApplication,
    changeStatus,
    removeApplication,
  };
};
