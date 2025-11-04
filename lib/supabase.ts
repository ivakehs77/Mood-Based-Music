import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL and Anon Key are required. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface FavoriteSong {
  id?: number;
  user_id?: string; // Will be used when Firebase Auth is implemented
  track_name: string;
  artist_name: string;
  collection_name: string;
  artwork_url: string;
  preview_url: string;
  mood: string;
  created_at?: string;
}

