export interface Salon {
  id: string;
  name: string;
  location: string;
  rating: number;
  matchScore: number;
  priceRange: string;
  specialties: string[];
}

export interface AnalysisResult {
  styleDescription: string;
  colors: string[];
  technique: string;
  recommendedSalons: Salon[];
}

export interface WaitlistForm {
  email: string;
  role: 'customer' | 'business';
}

export enum LoadingState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}