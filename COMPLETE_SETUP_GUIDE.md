# Complete Supabase Setup Guide - From Scratch

## Step 1: Create New Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click **"New Project"**
4. Fill in:
   - **Name**: `mood-based-music-app` (or any name you like)
   - **Database Password**: Create a strong password (SAVE THIS - you'll need it)
   - **Region**: Choose the closest to you
5. Click **"Create new project"**
6. Wait 1-2 minutes for the project to be ready

---

## Step 2: Get Your API Keys

1. Once your project is ready, click **"Settings"** (gear icon) in the left sidebar
2. Click **"API"** under Project Settings
3. You'll see two things you need:
   - **Project URL**: Copy this (looks like `https://xxxxx.supabase.co`)
   - **Project API keys** section:
     - **anon public**: Copy this key (long string starting with `eyJ...`)
     - ⚠️ **DO NOT use service_role** - that's for server-side only

**Save these somewhere temporarily** - you'll need them in Step 4.

---

## Step 3: Create the Database Table

1. In the left sidebar, click **"SQL Editor"**
2. Click **"New query"** button (top right)
3. Copy and paste this **ENTIRE** SQL code:

```sql
-- Create favorites table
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

-- Create indexes for faster queries
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_track_artist ON favorites(track_name, artist_name);

-- Enable Row Level Security
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations
CREATE POLICY "Allow all operations for anonymous users" ON favorites
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

4. Click the **"Run"** button (or press Ctrl/Cmd + Enter)
5. You should see: **"Success. No rows returned"** ✅

**If you see an error:**
- Error about "relation already exists" → Table is already created, skip to Step 4
- Any other error → Copy the error message and we'll fix it

---

## Step 4: Configure Your App

1. Open your project folder in your code editor
2. Find the `.env.local` file in the root folder
3. Open it and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**Replace with YOUR actual values from Step 2!**

Example:
```env
NEXT_PUBLIC_SUPABASE_URL=https://wuvvxqtfyhenbgesrbzc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

4. **Save the file**

---

## Step 5: Restart Your Dev Server

1. If your dev server is running, stop it (press `Ctrl+C` in terminal)
2. Start it again:
   ```bash
   npm run dev
   ```
3. Environment variables only load when the server starts, so this is important!

---

## Step 6: Test It!

1. Open your app in browser: `http://localhost:3000`
2. Click on a mood button (Happy, Sad, Chill, or Focus)
3. Wait for songs to load
4. Click the **⭐ star icon** on any song card (top-right corner)
5. The star should fill in (turn solid/golden)
6. Go back to Supabase dashboard → **Table Editor** → **favorites**
7. You should see your favorited song in the table! 🎉

---

## Troubleshooting

**Star icon doesn't work?**
- Check browser console (F12) for errors
- Make sure `.env.local` has correct values
- Make sure you restarted the server after adding env variables

**Table doesn't appear in Table Editor?**
- Refresh the page
- Make sure you ran the SQL successfully in Step 3

**"Failed to fetch favorites" error?**
- Check that your API keys are correct in `.env.local`
- Make sure the table exists (run `SELECT * FROM favorites LIMIT 1;` in SQL Editor)

---

## ✅ You're Done!

Your favorites feature should now work! Users can click the star to save songs, and they'll be stored in Supabase.

