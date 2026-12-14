export type ApplicationStatus = 'wishlist' | 'applied' | 'interview' | 'offer';

export interface JobApplication {
  id: string;
  company: string;
  position: string;
  location: string;
  salary?: string;
  jobUrl?: string;
  status: ApplicationStatus;
  appliedDate?: string;
  createdAt?: string;
}

export type NewJobApplication = Omit<JobApplication, 'id'>;
export type WorkModeFilter = 'all' | 'remote' | 'hybrid' | 'onsite';

