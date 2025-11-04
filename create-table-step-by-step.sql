-- Run these ONE AT A TIME in Supabase SQL Editor

-- STEP 1: Create the table (run this first)
CREATE TABLE favorites (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL DEFAULT 'anonymous',
  track_name TEXT NOT NULL,
  artist_name TEXT NOT NULL,
  collection_name TEXT,
  artwork_url TEXT NOT NULL,
  preview_url TEXT NOT NULL,
  mood TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- STEP 2: Create indexes (run this after step 1 succeeds)
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_track_artist ON favorites(track_name, artist_name);

-- STEP 3: Enable Row Level Security (run this after step 2)
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- STEP 4: Create the policy (run this last)
CREATE POLICY "Allow all operations for anonymous users" ON favorites
  FOR ALL
  USING (true)
  WITH CHECK (true);

