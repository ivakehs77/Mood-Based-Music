"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface FavoriteButtonProps {
  song: {
    trackName: string;
    artistName: string;
    collectionName: string;
    artworkUrl100: string;
    previewUrl: string;
  };
  mood: string;
  isFavorite?: boolean;
  onFavoriteChange?: () => void;
}

export default function FavoriteButton({
  song,
  mood,
  isFavorite = false,
  onFavoriteChange,
}: FavoriteButtonProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setLoading(true);

    try {
      const userId = user?.uid || 'anonymous';
      
      if (isFavorite) {
        // Remove from favorites
        // First, get the favorite ID
        const favoritesResponse = await fetch(`/api/favorites?user_id=${userId}`);
        const favoritesData = await favoritesResponse.json();
        const favorite = favoritesData.favorites?.find(
          (fav: any) =>
            fav.track_name === song.trackName &&
            fav.artist_name === song.artistName
        );

        if (favorite) {
          const response = await fetch(`/api/favorites?id=${favorite.id}&user_id=${userId}`, {
            method: 'DELETE',
          });

          if (!response.ok) {
            throw new Error('Failed to remove favorite');
          }
        }
      } else {
        // Add to favorites
        const response = await fetch('/api/favorites', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: userId,
            track_name: song.trackName,
            artist_name: song.artistName,
            collection_name: song.collectionName,
            artwork_url: song.artworkUrl100,
            preview_url: song.previewUrl,
            mood: mood,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to save favorite');
        }
      }

      if (onFavoriteChange) {
        onFavoriteChange();
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      alert('Failed to update favorite. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggleFavorite}
      disabled={loading}
      className={`
        absolute top-2 right-2 z-10 p-2 rounded-full
        transition-all duration-200
        ${isFavorite
          ? 'bg-amber-500 text-black hover:bg-amber-600'
          : 'bg-black/60 text-amber-300 hover:bg-black/80 hover:text-amber-400'
        }
        ${loading ? 'opacity-50 cursor-not-allowed' : ''}
      `}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      {loading ? (
        <svg
          className="w-4 h-4 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        <svg
          className="w-4 h-4"
          fill={isFavorite ? 'currentColor' : 'none'}
          stroke={isFavorite ? 'none' : 'currentColor'}
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345l2.125-5.111z"
          />
        </svg>
      )}
    </button>
  );
}

