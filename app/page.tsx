
"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import MoodSelector from "@/components/MoodSelector";
import FavoriteButton from "@/components/FavoriteButton";

type Mood = "happy" | "sad" | "chill" | "focus";

interface Song {
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl: string;
}

interface MusicResponse {
  mood: Mood;
  songs: Song[];
  count: number;
}

export default function Home() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [favoritesLoading, setFavoritesLoading] = useState(false);

  const handleMoodSelect = async (mood: Mood) => {
    setSelectedMood(mood);
    setLoading(true);
    setError(null);
    // Stop any playing audio when switching moods
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingIndex(null);

    try {
      const response = await fetch(`/api/music?mood=${mood}`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch music");
      }

      const data: MusicResponse = await response.json();
      setSongs(data.songs);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayPause = (index: number, previewUrl: string) => {
    // If clicking the same song that's playing, pause it
    if (playingIndex === index && audioRef.current) {
      audioRef.current.pause();
      setPlayingIndex(null);
      audioRef.current = null;
      return;
    }

    // Stop any currently playing audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    // If no preview URL, don't play
    if (!previewUrl) {
      return;
    }

    // Create new audio element and play
    const audio = new Audio(previewUrl);
    audioRef.current = audio;
    setPlayingIndex(index);

    audio.play().catch((err) => {
      console.error("Error playing audio:", err);
      setPlayingIndex(null);
      audioRef.current = null;
    });

    // Reset state when audio ends
    audio.addEventListener("ended", () => {
      setPlayingIndex(null);
      audioRef.current = null;
    });
  };

  // Fetch favorites on mount and when user changes
  useEffect(() => {
    fetchFavorites();
  }, [user]);

  const fetchFavorites = async () => {
    setFavoritesLoading(true);
    try {
      const userId = user?.uid || 'anonymous';
      const response = await fetch(`/api/favorites?user_id=${userId}`);
      if (response.ok) {
        const data = await response.json();
        const favoriteSet = new Set<string>(
          (data.favorites?.map((fav: any) => `${fav.track_name}|${fav.artist_name}`) || []) as string[]
        );
        setFavorites(favoriteSet);
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setFavoritesLoading(false);
    }
  };

  const checkIsFavorite = (trackName: string, artistName: string): boolean => {
    return favorites.has(`${trackName}|${artistName}`);
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-900 via-yellow-900 to-black py-12 px-4 relative overflow-hidden flex flex-col">
      <div className="max-w-4xl mx-auto relative z-10 flex-1">
        {/* Navigation */}
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => router.push('/favorites')}
            className="px-3 py-1.5 bg-black/40 backdrop-blur-sm border border-amber-500/30 text-amber-300 rounded-lg hover:bg-black/60 hover:border-amber-400/60 transition-all duration-200 flex items-center gap-2 text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345l2.125-5.111z" />
            </svg>
            My Favorites
          </button>
          
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-amber-300/70 text-sm">{user.email}</span>
              <button
                onClick={signOut}
                className="px-3 py-1.5 bg-black/40 backdrop-blur-sm border border-amber-500/30 text-amber-300 rounded-lg hover:bg-black/60 hover:border-amber-400/60 transition-all duration-200 text-sm font-medium"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => router.push('/login')}
              className="px-3 py-1.5 bg-black/40 backdrop-blur-sm border border-amber-500/30 text-amber-300 rounded-lg hover:bg-black/60 hover:border-amber-400/60 transition-all duration-200 text-sm font-medium"
            >
              Sign In
            </button>
          )}
        </div>

        <div className="text-center mb-12 relative">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-4 relative" style={{ fontFamily: 'Kugile, sans-serif' }}>
            <span 
              style={{
                color: '#FFD700',
                textShadow: '0 0 10px rgba(255, 215, 0, 0.8), 0 0 20px rgba(255, 215, 0, 0.6), 0 0 30px rgba(255, 215, 0, 0.4), 2px 2px 4px rgba(0, 0, 0, 0.8)',
                WebkitTextStroke: '0.5px rgba(255, 215, 0, 0.3)',
                letterSpacing: '0.05em',
                fontWeight: 900,
              }}
            >
              🎵 Mood-Based Music
            </span>
          </h1>
          <p className="text-lg md:text-xl text-amber-200 drop-shadow-md mt-3">
            Select your mood and discover music that matches
          </p>
        </div>

        <div className="mb-8">
          <MoodSelector
            selectedMood={selectedMood}
            onMoodSelect={handleMoodSelect}
          />
        </div>

        <div className="mt-8 transition-all duration-300 ease-in-out">
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 border-t-transparent"></div>
              <p className="mt-4 text-amber-200">
                Loading music...
              </p>
            </div>
          )}

          {error && (
            <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/50 text-red-100 px-4 py-3 rounded-lg mb-4">
              <p className="font-semibold">Error:</p>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && songs.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-amber-100 mb-6 drop-shadow-md">
                Songs for {selectedMood} mood ({songs.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {songs.map((song, index) => (
                  <div
                    key={index}
                    className="bg-black/40 backdrop-blur-sm border border-amber-500/20 rounded-lg shadow-lg overflow-hidden hover:shadow-amber-500/30 hover:shadow-2xl transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-1 relative group"
                  >
                    <div className="aspect-square bg-black/60 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={song.artworkUrl100}
                        alt={song.collectionName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src =
                            "https://via.placeholder.com/300x300?text=No+Image";
                        }}
                      />
                      {/* Play button overlay */}
                      {song.previewUrl && (
                        <button
                          onClick={() => handlePlayPause(index, song.previewUrl)}
                          className={`
                            absolute inset-0 flex items-center justify-center
                            bg-black bg-opacity-40 group-hover:bg-opacity-50
                            transition-all duration-200
                            ${playingIndex === index ? "bg-opacity-60" : ""}
                          `}
                        >
                          {playingIndex === index ? (
                            <div className="bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full p-4 shadow-lg shadow-amber-500/50">
                              <svg
                                className="w-8 h-8 text-black"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                              </svg>
                            </div>
                          ) : (
                            <div className="bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full p-4 shadow-lg shadow-amber-500/50 transform group-hover:scale-110 transition-transform">
                              <svg
                                className="w-8 h-8 text-black ml-1"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          )}
                        </button>
                      )}
                      {/* Favorite button */}
                      {selectedMood && (
                        <FavoriteButton
                          song={song}
                          mood={selectedMood}
                          isFavorite={checkIsFavorite(song.trackName, song.artistName)}
                          onFavoriteChange={fetchFavorites}
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-amber-100 mb-1 truncate">
                        {song.trackName}
                      </h3>
                      <p className="text-amber-300 text-sm mb-1">
                        {song.artistName}
                      </p>
                      <p className="text-amber-400/70 text-xs truncate">
                        {song.collectionName}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && !error && selectedMood && songs.length === 0 && (
            <div className="text-center py-12 text-amber-200">
              <p>No songs found for this mood.</p>
            </div>
          )}

          {!loading && !error && !selectedMood && (
            <div className="text-center py-12 text-amber-200">
              <p className="text-lg">Select a mood above to get started!</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center mt-8 pt-8 border-t border-amber-500/20">
        <div className="flex items-center justify-center gap-3">
          <p className="text-amber-300/80 text-sm" style={{ fontFamily: 'Kugile, sans-serif' }}>Made by ivakehs</p>
          <a 
            href="https://github.com/ivakehs77" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-amber-300/80 hover:text-amber-400 transition-colors duration-200"
            aria-label="GitHub Profile"
          >
            <svg 
              className="w-5 h-5" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
      </footer>
    </main>
  );
}
