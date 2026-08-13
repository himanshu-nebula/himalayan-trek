import { api } from '@/lib/api-client';
import type { BaseResponse } from '@/types/api/base';

export interface TrekHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface TrekItineraryDay {
  day: number;
  title: string;
  description: string;
  distance: string;
  altitude: string;
}

export interface Trek {
  id: string;
  slug: string;
  name: string;
  region: string;
  state: string;
  duration_days: number;
  difficulty_level: string;
  max_altitude: string;
  best_season: string[];
  base_camp: string;
  short_description: string;
  description: string;
  highlights: TrekHighlight[];
  why_join: TrekHighlight[];
  itinerary: TrekItineraryDay[];
  what_to_carry: string[];
  fitness_required: string;
  cost_inr: number;
  cover_image_url: string;
  gallery_urls: string[];
  status: string;
  featured: boolean;
}

export interface TrekSummary {
  slug: string;
  name: string;
  region: string;
  state: string;
  duration_days: number;
  difficulty_level: string;
  max_altitude: string;
  cover_image_url: string;
  short_description: string;
  cost_inr: number;
  best_season: string[];
}

export const fetchTreks = async (params?: {
  difficulty?: string;
  duration?: string;
  featured?: boolean;
}) => {
  const response = await api.get<BaseResponse<{ treks: Trek[] }>>('/treks', { params });
  return response.data;
};

export const fetchTrekBySlug = async (slug: string) => {
  const response = await api.get<BaseResponse<{ trek: Trek; related: TrekSummary[] }>>(
    `/treks/${slug}`,
  );
  return response.data;
};
