# Firebase Auth Setup Guide

## Step 1: Create Firebase Project

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click "Add project" or "Create a project"
3. Fill in:
   - **Project name**: `mood-based-music-app` (or your choice)
   - **Google Analytics**: Optional (can disable)
4. Click "Create project"
5. Wait for project to be created

## Step 2: Enable Authentication

1. In your Firebase project dashboard, click **"Authentication"** in the left sidebar
2. Click **"Get started"**
3. Go to the **"Sign-in method"** tab
4. Enable these providers:
   - **Email/Password**: Click → Enable → Save
   - **Google**: Click → Enable → Save (optional but recommended)

## Step 3: Get Your Firebase Config

1. Click the **gear icon** ⚙️ next to "Project Overview"
2. Click **"Project settings"**
3. Scroll down to "Your apps" section
4. Click the **Web icon** (`</>`)
5. Register your app:
   - **App nickname**: `Mood-Based Music App`
   - **Firebase Hosting**: Not needed (skip)
6. Copy the `firebaseConfig` object that appears

## Step 4: Add Config to Environment Variables

1. Open your `.env.local` file in the project root
2. Add your Firebase config values:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

**Example:**
```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=mood-app-12345.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=mood-app-12345
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=mood-app-12345.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

## Step 5: Restart Your Dev Server

```bash
# Stop current server (Ctrl+C)
npm run dev
```

## Step 6: Test Authentication

1. Go to `/login` in your app
2. Try signing up with email/password
3. Or click "Continue with Google" to test Google sign-in
4. After signing in, you should see your email in the top-right corner
5. Your favorites will now be saved per user!

## ✅ You're Done!

Now users can:
- Sign up/Sign in with email or Google
- Each user has their own favorites
- Favorites sync across devices when logged in
- Sign out when done

## Security Note

The API routes now accept `user_id` from the client. For production, you should:
1. Verify Firebase ID tokens on the server
2. Use Firebase Admin SDK to validate tokens
3. Don't trust client-provided user IDs for sensitive operations

For now, the current setup works for development and MVP!

