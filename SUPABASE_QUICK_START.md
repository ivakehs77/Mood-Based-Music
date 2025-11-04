# Quick Supabase Setup Guide

## Step 1: Get Your API Keys

1. In Supabase dashboard, go to **Settings** → **API** (or **Project Settings** → **API**)
2. You'll see:
   - **Project URL** - Copy this (looks like: `https://xxxxx.supabase.co`)
   - **Project API keys** section:
     - **anon public** - Copy this key (this is the one we need)
     - **service_role** - Don't use this (it's for server-side only)

## Step 2: Create the Database Table

1. In the left sidebar, click **SQL Editor**
2. Click **New query** button
3. Copy and paste this entire SQL code:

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

4. Click **Run** button (or press Ctrl/Cmd + Enter)
5. You should see "Success. No rows returned"

## Step 3: Set Up Environment Variables

1. In your project folder, create a file named `.env.local` (if it doesn't exist)
2. Add these two lines (replace with YOUR actual values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Example:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.example
```

## Step 4: Restart Your Dev Server

1. Stop your current dev server (Ctrl/C in terminal)
2. Start it again: `npm run dev`
3. The environment variables need a restart to load

## Step 5: Test It!

1. Open your app in the browser
2. Select a mood (happy, sad, chill, or focus)
3. Click the **star icon** (⭐) on any song card
4. Go back to Supabase → **Table Editor** → **favorites** table
5. You should see your favorited song there!

## Troubleshooting

**If you see errors:**
- Make sure `.env.local` is in the project root (same folder as `package.json`)
- Make sure you restarted the dev server after adding env variables
- Check that the SQL script ran successfully in Supabase
- Check browser console for any error messages

**Note:** JWT keys are for advanced authentication - you don't need them right now!

