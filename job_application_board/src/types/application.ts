export type ApplicationStatus = 'wishlist' | 'applied' | 'interview' | 'offer';

export interface JobApplication {
  id: string;
  company: string;
  position: string;
  location: string;
  salary?: string;
  url?: string;
  status: ApplicationStatus;
  createdAt?: string;
}

export type NewJobApplication = Omit<JobApplication, 'id'>;
