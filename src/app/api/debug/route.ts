import { createClient } from '@/utils/supabase/server';
import { ApiResponses, handleApiError } from '@/lib/api-responses';

export async function GET() {
  console.log('=== DEBUG ENDPOINT ===');

  try {
    const supabase = await createClient();
    console.log('Supabase client created');

    // Try a simple query
    console.log('Running test query...');
    const { data: users, error } = await supabase.from('users').select('count', { count: 'exact', head: true });
    
    if (error) {
      console.error('Supabase query error:', error);
      throw error;
    }

    return ApiResponses.success({
      status: 'ok',
      database: 'connected',
      env: {
        SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
      },
    });
  } catch (error) {
    console.error('Debug endpoint error:', error);
    return handleApiError(error);
  }
}
