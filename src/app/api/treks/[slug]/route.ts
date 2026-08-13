import { NextRequest } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { ApiResponses, handleApiError } from '@/lib/api-responses';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const supabase = await createClient();

    const { data: trek, error } = await supabase
      .from('treks')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();

    if (error) throw error;

    if (!trek) {
      return ApiResponses.error('Trek not found', 404, 'NOT_FOUND');
    }

    // Also fetch related treks in the same state (excluding current)
    const { data: related } = await supabase
      .from('treks')
      .select('slug, name, region, state, duration_days, difficulty_level, max_altitude, cover_image_url, short_description, cost_inr, best_season')
      .eq('status', 'published')
      .neq('slug', slug)
      .limit(3);

    return ApiResponses.success(
      { trek, related: related || [] },
      'Trek retrieved successfully',
    );
  } catch (error) {
    return handleApiError(error);
  }
}
