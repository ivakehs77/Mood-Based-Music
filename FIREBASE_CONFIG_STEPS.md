# How to Get Firebase Config - Step by Step

## Method 1: From Project Settings (Recommended)

### Step 1: Open Project Settings
1. In your Firebase Console (https://console.firebase.google.com)
2. Make sure you're in your project (check the project name at the top)
3. Click the **gear icon (⚙️)** next to "Project Overview" in the left sidebar
4. Click **"Project settings"**

### Step 2: Find "Your apps" Section
1. Scroll down the Project settings page
2. Look for a section called **"Your apps"** or **"SDK setup and configuration"**
3. You should see:
   - A list of apps (iOS, Android, Web)
   - Or a button that says **"Add app"** or shows a web icon `</>`

### Step 3: Add Web App (if you haven't already)
1. If you don't see a web app, click the **Web icon** `</>` (or "Add app" → "Web")
2. In the popup:
   - **App nickname**: Enter "Mood-Based Music App" (or any name)
   - **Firebase Hosting**: Leave unchecked (we don't need it)
3. Click **"Register app"**

### Step 4: Copy the Config
After registering, you'll see a code block that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

**Copy these values!**

---

## Method 2: Alternative - General Tab

If you can't find "Your apps" section:

1. In **Project settings**, make sure you're on the **"General"** tab
2. Look for:
   - **Project ID**: This is your `projectId`
   - **Project number**: This might be your `messagingSenderId`
3. Go to **"Service accounts"** tab for other details

But this method is incomplete - **Method 1 is better!**

---

## Method 3: If You Still Can't Find It

### Option A: Check if you're in the right place
- Make sure you're in the **correct Firebase project**
- The project name should match what you created

### Option B: Look for SDK setup
1. In Project settings, look for tabs:
   - General
   - Service accounts
   - **SDK setup and configuration** ← This might have it
   
### Option C: Check the URL
- The URL should be: `https://console.firebase.google.com/project/YOUR-PROJECT-ID/settings/general`
- Replace `YOUR-PROJECT-ID` with your actual project ID

---

## What Each Value Means

Once you have the config, you need these 6 values for `.env.local`:

1. **apiKey** → `NEXT_PUBLIC_FIREBASE_API_KEY`
2. **authDomain** → `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
3. **projectId** → `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
4. **storageBucket** → `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
5. **messagingSenderId** → `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
6. **appId** → `NEXT_PUBLIC_FIREBASE_APP_ID`

---

## Still Having Issues?

If you still can't find it:
1. Take a screenshot of your Firebase Console
2. Or tell me what you see when you:
   - Click the gear icon
   - Go to Project settings
   - What tabs/options do you see?

I can guide you more specifically based on what you're seeing!

