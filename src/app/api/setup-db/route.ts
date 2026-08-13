import { NextRequest } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { ApiResponses, handleApiError } from '@/lib/api-responses';

export async function POST(_request: NextRequest) {
  try {
    const supabase = await createClient();

    // 1. Create treks table
    const { error: treksError } = await supabase.rpc('exec_sql', {
      query: `
        CREATE TABLE IF NOT EXISTS treks (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL,
          region TEXT NOT NULL,
          state TEXT NOT NULL,
          duration_days INTEGER NOT NULL,
          difficulty_level TEXT NOT NULL DEFAULT 'Moderate',
          max_altitude TEXT NOT NULL,
          best_season TEXT[] DEFAULT '{}',
          base_camp TEXT NOT NULL,
          short_description TEXT NOT NULL,
          description TEXT NOT NULL,
          highlights JSONB DEFAULT '[]',
          why_join JSONB DEFAULT '[]',
          itinerary JSONB DEFAULT '[]',
          what_to_carry TEXT[] DEFAULT '{}',
          fitness_required TEXT NOT NULL,
          cost_inr INTEGER NOT NULL DEFAULT 0,
          cover_image_url TEXT,
          gallery_urls TEXT[] DEFAULT '{}',
          status TEXT NOT NULL DEFAULT 'published',
          featured BOOLEAN NOT NULL DEFAULT false,
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
        )
      `,
    });
    if (treksError) throw treksError;

    // 2. Create profiles table
    const { error: profilesError } = await supabase.rpc('exec_sql', {
      query: `
        CREATE TABLE IF NOT EXISTS profiles (
          id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
          full_name TEXT,
          phone TEXT,
          emergency_contact TEXT,
          trekking_experience TEXT DEFAULT 'Beginner',
          created_at TIMESTAMPTZ DEFAULT NOW()
        )
      `,
    });
    if (profilesError) throw profilesError;

    // 3. Create bookmarks table
    const { error: bookmarksError } = await supabase.rpc('exec_sql', {
      query: `
        CREATE TABLE IF NOT EXISTS bookmarks (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
          trek_id UUID REFERENCES treks(id) ON DELETE CASCADE,
          created_at TIMESTAMPTZ DEFAULT NOW(),
          UNIQUE(user_id, trek_id)
        )
      `,
    });
    if (bookmarksError) throw bookmarksError;

    return ApiResponses.success(
      { tables: ['treks', 'profiles', 'bookmarks'] },
      'Database tables created successfully',
    );
  } catch (error) {
    return handleApiError(error);
  }
}
