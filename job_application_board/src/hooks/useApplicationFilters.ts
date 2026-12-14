import { useMemo, useState } from 'react';
import type{ JobApplication, WorkModeFilter } from '../types/application';

export const useApplicationFilters = (applications: JobApplication[]) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [workMode, setWorkMode] = useState<WorkModeFilter>('all');

  const filteredApplications = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return applications.filter((app) => {
      const matchesSearch =
        !query ||
        app.company.toLowerCase().includes(query) ||
        app.position.toLowerCase().includes(query);

      const loc = app.location.toLowerCase();
      const matchesMode =
        workMode === 'all' ||
        (workMode === 'remote' && loc.includes('remote')) ||
        (workMode === 'hybrid' && loc.includes('hybrid')) ||
        (workMode === 'onsite' && !loc.includes('remote') && !loc.includes('hybrid'));

      return matchesSearch && matchesMode;
    });
  }, [applications, searchQuery, workMode]);

  return {
    searchQuery,
    setSearchQuery,
    workMode,
    setWorkMode,
    filteredApplications,
  };
};
