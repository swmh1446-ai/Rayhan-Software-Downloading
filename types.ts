/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RepairService {
  id: string;
  name: string;
  description: string;
  iconName: string; // lucide icon name
  averageTime: string;
  badge?: string;
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  beforeImageUrl?: string;
  successStat: string;
  complexity: 'Standard' | 'Advanced' | 'Expert';
}

export interface GalleryImage {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  description: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  text: string;
  rating: number;
  date: string;
  device?: string;
  isFeatured?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  diagnosticStep?: number;
}

export type ViewState = 
  | { type: 'home' }
  | { type: 'booking-success', appointmentDetails: any };
