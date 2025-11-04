# 🎵 Mood-Based Music App

A modern web application that recommends music based on your current mood. Discover songs, save favorites, and enjoy 30-second previews—all with a beautiful golden and black themed UI.

![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen) [![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black)](https://vercel.com)

**Live URL:** [mood-based-music.vercel.app](https://mood-based-music.vercel.app)

---

## ✨ Features

### 🎭 Mood Selection
- Choose from 4 moods: **Happy** ✨, **Sad** 🌙, **Chill** 🌊, **Focus** ⚡
- Smart music recommendations using multiple search strategies
- Fetches real-time data from iTunes API

### 🎵 Music Discovery
- Browse curated song recommendations based on mood
- Play 30-second previews directly in the app
- View song details: artist, album, artwork
- Smooth transitions and hover effects

### ⭐ Favorites System
- Save your favorite songs
- View all favorites in a dedicated page
- User-specific favorites (each user has their own list)
- Persistent storage with Supabase

### 🔐 Authentication
- Email/Password sign up and sign in
- Google Sign-In support
- Secure user sessions
- User-specific data isolation

### 🎨 Beautiful UI
- Golden and black gradient theme
- Custom "Kugile" font for headings
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Glassmorphism effects

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router) - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management

### Backend & APIs
- **Next.js API Routes** - Serverless functions
- **iTunes Search API** - Music data
- **Supabase** - Database (PostgreSQL)
- **Firebase Auth** - User authentication

### Deployment
- **Vercel** - Hosting and CI/CD
- **GitHub** - Version control

---

## 📁 Project Structure

```
mood-based-music/
├── app/
│   ├── api/
│   │   ├── favorites/route.ts    # Favorites CRUD operations
│   │   └── music/route.ts        # Music search API
│   ├── favorites/
│   │   └── page.tsx              # Favorites page
│   ├── login/
│   │   └── page.tsx              # Login/Signup page
│   ├── layout.tsx                # Root layout with AuthProvider
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles & font
├── components/
│   ├── FavoriteButton.tsx        # Favorite toggle button
│   └── MoodSelector.tsx         # Mood selection buttons
├── contexts/
│   └── AuthContext.tsx           # Firebase Auth context
├── lib/
│   ├── firebase.ts               # Firebase configuration
│   └── supabase.ts               # Supabase client
├── public/
│   └── fonts/
│       └── Kugile_Demo.ttf       # Custom font
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Firebase project (for authentication)
- Supabase project (for database)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ivakehs77/Mood-Based-Music.git
   cd Mood-Based-Music
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
   ```

4. **Set up Supabase**
   - Create a Supabase project
   - Run the SQL script in `STEP3_SQL.sql` to create the `favorites` table
   - See `COMPLETE_SETUP_GUIDE.md` for detailed instructions

5. **Set up Firebase**
   - Create a Firebase project
   - Enable Authentication (Email/Password and Google)
   - Add your localhost domain to authorized domains
   - See `FIREBASE_SETUP.md` for detailed instructions

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📚 API Endpoints

### `/api/music`
- **Method:** GET
- **Query:** `?mood=happy|sad|chill|focus`
- **Returns:** Array of songs matching the mood

### `/api/favorites`
- **GET:** Fetch user's favorites
  - Query: `?user_id=user_id`
- **POST:** Save a favorite
  - Body: `{ user_id, track_name, artist_name, artwork_url, preview_url, mood }`
- **DELETE:** Remove a favorite
  - Query: `?id=favorite_id&user_id=user_id`

---

## 🎨 Features Explained

### Smart Music Recommendations
The app uses multiple search strategies for each mood:
- **Happy:** Upbeat pop, dance, funk, disco + artists like Pharrell Williams, Bruno Mars
- **Sad:** Ballads, emotional songs + artists like Adele, Billie Eilish
- **Chill:** Lofi, ambient, chillwave + artists like Tycho, Bonobo
- **Focus:** Instrumental, classical, study music + artists like Ludovico Einaudi

### User Authentication Flow
1. User signs up/signs in via Firebase Auth
2. User ID is stored in context
3. All favorites are scoped to user ID
4. Data persists across sessions

### Favorites System
- Each favorite is linked to a user ID
- Favorites are stored in Supabase PostgreSQL database
- Real-time sync across devices when logged in
- Anonymous users can also use the app (with temporary favorites)

---

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add all environment variables in Vercel dashboard
4. Deploy!
5. Add your Vercel domain to Firebase authorized domains

See `DEPLOY_TO_VERCEL.md` for detailed deployment instructions.

---

## 🔧 Configuration Files

- `tailwind.config.ts` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `next.config.mjs` - Next.js configuration
- `.gitignore` - Git ignore rules (includes `.env.local`)

---

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 🎯 Usage

1. **Select a Mood**
   - Click on Happy, Sad, Chill, or Focus
   - Wait for songs to load

2. **Browse Songs**
   - View song cards with artwork
   - Click play button to preview (30 seconds)
   - Click star icon to add to favorites

3. **Manage Favorites**
   - Click "My Favorites" in top-left
   - View all saved songs
   - Remove favorites by clicking the star again

4. **Authentication**
   - Click "Sign In" to create account or login
   - Use Email/Password or Google Sign-In
   - Your favorites sync across devices

---

## 🛡️ Security Notes

- Environment variables are kept secure (never committed)
- Firebase Auth handles secure authentication
- Supabase RLS (Row Level Security) policies can be configured
- API routes validate user IDs

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👤 Author

**ivakehs**
- GitHub: [@ivakehs77](https://github.com/ivakehs77)
- Live App: [mood-based-music.vercel.app](https://mood-based-music.vercel.app)

---

## 🙏 Acknowledgments

- iTunes API for music data
- Firebase for authentication
- Supabase for database
- Vercel for hosting
- Next.js team for the amazing framework

---

## 📈 Future Enhancements

Potential features to add:
- [ ] Playlist creation
- [ ] Share playlists with friends
- [ ] Music history tracking
- [ ] More mood options
- [ ] Advanced filtering
- [ ] Dark/Light theme toggle
- [ ] Mobile app version

---

## 🐛 Troubleshooting

### Common Issues

**Firebase Auth not working:**
- Check that your domain is added to Firebase authorized domains
- Verify environment variables are set correctly

**Favorites not saving:**
- Check Supabase connection
- Verify user is logged in
- Check browser console for errors

**Songs not loading:**
- Check iTunes API availability
- Verify API route is working
- Check network tab in browser console

---

**Made with ❤️ using Next.js, TypeScript, and Tailwind CSS**

