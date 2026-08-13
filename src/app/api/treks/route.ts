import { NextRequest } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { ApiResponses, handleApiError } from '@/lib/api-responses';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);

    const difficulty = searchParams.get('difficulty');
    const duration = searchParams.get('duration');
    const featured = searchParams.get('featured');

    let query = supabase
      .from('treks')
      .select('*')
      .eq('status', 'published')
      .order('featured', { ascending: false })
      .order('name', { ascending: true });

    if (difficulty && difficulty !== 'all') {
      query = query.eq('difficulty_level', difficulty);
    }

    if (duration && duration !== 'all') {
      switch (duration) {
        case '1d':
          query = query.eq('duration_days', 1);
          break;
        case '2d':
          query = query.eq('duration_days', 2);
          break;
        case '3d+':
          query = query.gte('duration_days', 3).lt('duration_days', 5);
          break;
        case 'multi':
          query = query.gte('duration_days', 5);
          break;
      }
    }

    if (featured === 'true') {
      query = query.eq('featured', true);
    }

    const { data: treks, error } = await query;

    if (error) throw error;

    return ApiResponses.success(
      { treks: treks || [] },
      'Treks retrieved successfully',
    );
  } catch (error) {
    return handleApiError(error);
  }
}
