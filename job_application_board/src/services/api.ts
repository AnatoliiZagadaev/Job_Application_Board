import type{ ApplicationStatus, JobApplication, NewJobApplication } from '../types/application';

const BASE_URL = 'http://localhost:3001/applications';

// GET: Отримання всіх заявок
export const fetchApplications = async (): Promise<JobApplication[]> => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Error loading applications: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

// POST: Створення нової заявки
export const createApplication = async (
  newApplication: NewJobApplication
): Promise<JobApplication> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...newApplication,
      createdAt: newApplication.createdAt || new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Error creating request: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

// PATCH: Оновлення статусу заявки (для Drag & Drop)
export const updateApplicationStatus = async (
  id: string,
  status: ApplicationStatus
): Promise<JobApplication> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error(`Error updating status:${response.status} ${response.statusText}`);
  }

  return response.json();
};

// DELETE: Видалення заявки
export const deleteApplication = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Error deleting application: ${response.status} ${response.statusText}`);
  }
};
