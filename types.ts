
export interface AuditRequest {
  url?: string;
  description?: string;
  images: string[]; // Base64 strings
}

export interface AuditResponse {
  uxUsability: string;
  visualDesign: string;
  accessibility: string;
  responsiveness: string;
  checklist: string[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
