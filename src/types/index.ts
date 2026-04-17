export type ProfileData = any;
export type PortfolioMoment = any;
export type EventListItem = any;
export type GalleryFolder = any;
export type SessionUser = any;
export type SPECIALIZATION_OPTIONS = any;
export type UploadQueueItem = {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: "queued" | "uploading" | "completed" | "failed";
  error?: string;

 
  context?: {
    eventId: string;
    eventName: string;
    uploadedBy: string;
  };
};
export type DashboardSnapshot = any;
export type UserRole = any;
export type EventBase = any;
export const SPECIALIZATION_OPTIONS: any = [];