    import type{ ApplicationStatus, JobApplication, NewJobApplication } from '../types/application';

const BASE_URL = 'http://localhost:3001/applications';

export const fetchApplications = async (): Promise<JobApplication[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch applications: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

export const createApplication = async (
  newApplication: NewJobApplication
): Promise<JobApplication> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newApplication),
  });
  if (!response.ok) {
    throw new Error(`Failed to create application: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

export const updateApplicationStatus = async (
  id: string,
  status: ApplicationStatus
): Promise<JobApplication> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    throw new Error(`Failed to update application status: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

export const deleteApplication = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error(`Failed to delete application: ${response.status} ${response.statusText}`);
  }
};

