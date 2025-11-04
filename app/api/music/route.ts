import { NextRequest, NextResponse } from "next/server";

type Mood = "happy" | "sad" | "chill" | "focus";

interface iTunesSong {
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl: string;
  trackId: number;
  primaryGenreName?: string;
}

// Multiple search strategies for each mood to get better recommendations
const MOOD_SEARCH_STRATEGIES: Record<Mood, string[]> = {
  happy: [
    // Upbeat genres and styles
    "upbeat pop",
    "dance pop",
    "indie pop",
    "funk",
    "disco",
    // Specific artists known for happy/upbeat music
    "Pharrell Williams",
    "Bruno Mars",
    "Daft Punk",
    "ABBA",
    "The Jackson 5",
  ],
  sad: [
    // Emotional keywords
    "ballad",
    "emotional",
    "acoustic ballad",
    "piano ballad",
    // Specific artists known for emotional music
    "Adele",
    "Sam Smith",
    "Billie Eilish",
    "Lana Del Rey",
    "Radiohead",
  ],
  chill: [
    // Chill genres
    "lofi hip hop",
    "ambient",
    "chillwave",
    "smooth jazz",
    "neo soul",
    // Specific artists
    "Tycho",
    "Bonobo",
    "Nujabes",
    "FKJ",
    "Glass Animals",
  ],
  focus: [
    // Instrumental and focus music
    "instrumental",
    "classical",
    "ambient",
    "binaural beats",
    "study music",
    // Specific focus-friendly artists
    "Ludovico Einaudi",
    "Max Richter",
    "Brian Eno",
    "Steve Reich",
  ],
};

// Fetch songs from iTunes with a search term
async function fetchItunesSongs(
  searchTerm: string,
  limit: number = 10
): Promise<iTunesSong[]> {
  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
      searchTerm
    )}&media=music&limit=${limit}`;

    const res = await fetch(url);
    const data = await res.json();

    return (data.results || []).map((item: any) => ({
      trackName: item.trackName,
      artistName: item.artistName,
      collectionName: item.collectionName,
      artworkUrl100: item.artworkUrl100,
      previewUrl: item.previewUrl,
      trackId: item.trackId,
      primaryGenreName: item.primaryGenreName,
    }));
  } catch (error) {
    console.error(`Error fetching songs for "${searchTerm}":`, error);
    return [];
  }
}

// Remove duplicates based on trackId
function removeDuplicates(songs: iTunesSong[]): iTunesSong[] {
  const seen = new Set<number>();
  return songs.filter((song) => {
    if (seen.has(song.trackId)) {
      return false;
    }
    seen.add(song.trackId);
    return true;
  });
}

// Filter and prioritize songs based on mood
function filterByMood(songs: iTunesSong[], mood: Mood): iTunesSong[] {
  return songs.filter((song) => {
    // Only include songs with preview URLs
    if (!song.previewUrl) return false;

    // Filter out explicit content if needed (optional)
    // You can add more sophisticated filtering here

    return true;
  });
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const mood = searchParams.get("mood") as Mood | null;

  if (!mood) {
    return NextResponse.json(
      { error: "Mood parameter is required" },
      { status: 400 }
    );
  }

  if (!Object.keys(MOOD_SEARCH_STRATEGIES).includes(mood)) {
    return NextResponse.json(
      { error: "Invalid mood. Must be one of: happy, sad, chill, focus" },
      { status: 400 }
    );
  }

  // Get multiple search strategies for this mood
  const searchTerms = MOOD_SEARCH_STRATEGIES[mood];

  // Fetch songs from multiple search strategies in parallel
  const fetchPromises = searchTerms.map((term) =>
    fetchItunesSongs(term, 8) // Fetch 8 songs per search term
  );

  const resultsArrays = await Promise.all(fetchPromises);
  
  // Combine all results
  let allSongs: iTunesSong[] = resultsArrays.flat();

  // Remove duplicates
  allSongs = removeDuplicates(allSongs);

  // Filter and prioritize
  allSongs = filterByMood(allSongs, mood);

  // Shuffle to mix different search results, then take top 15
  allSongs = allSongs.sort(() => Math.random() - 0.5).slice(0, 15);

  // Map to the format expected by frontend
  const songs = allSongs.map((item) => {
    // iTunes trick: replace 100x100 with 500x500 for better quality
    const highResArtwork = item.artworkUrl100
      ? item.artworkUrl100.replace("100x100bb", "500x500bb")
      : item.artworkUrl100;

    return {
      trackName: item.trackName,
      artistName: item.artistName,
      collectionName: item.collectionName,
      artworkUrl100: highResArtwork,
      previewUrl: item.previewUrl,
    };
  });

  return NextResponse.json({
    mood,
    songs,
    count: songs.length,
  });
}
