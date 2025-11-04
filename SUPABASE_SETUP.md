# Supabase Setup Instructions

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - Project name: `mood-based-music-app` (or your choice)
   - Database password: (save this securely)
   - Region: Choose closest to you
5. Click "Create new project" (takes 1-2 minutes)

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

## Step 3: Create the Favorites Table

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Paste and run this SQL:

```sql
-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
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

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_track_artist ON favorites(track_name, artist_name);

-- Enable Row Level Security (RLS)
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for now - will be restricted when auth is added)
CREATE POLICY "Allow all operations for anonymous users" ON favorites
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

## Step 4: Configure Environment Variables

1. Create a `.env.local` file in your project root (copy from `.env.local.example`)
2. Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

3. Restart your Next.js development server after adding these variables

## Step 5: Test the Setup

1. Start your dev server: `npm run dev`
2. Select a mood and view songs
3. Click the star icon on a song to add it to favorites
4. Check your Supabase dashboard → **Table Editor** → `favorites` to see saved songs

## Future: Firebase Auth Integration

When you're ready to add user authentication:

1. Create a Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Email/Password or Google)
3. Get your Firebase config
4. Update the `user_id` field in favorites to use Firebase user IDs
5. Update RLS policies in Supabase to restrict access by user_id

