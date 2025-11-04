-- The 'favorites' table already exists! Just run these remaining steps:

-- STEP 2: Create indexes (run this)
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_track_artist ON favorites(track_name, artist_name);

-- STEP 3: Enable Row Level Security (run this)
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- STEP 4: Create the policy (run this last)
-- If you get an error that policy already exists, that's fine - skip it
CREATE POLICY IF NOT EXISTS "Allow all operations for anonymous users" ON favorites
  FOR ALL
  USING (true)
  WITH CHECK (true);
