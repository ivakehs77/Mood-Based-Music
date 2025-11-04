import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { FavoriteSong } from '@/lib/supabase';

// GET - Fetch all favorite songs
export async function GET(request: NextRequest) {
  try {
    // Get user_id from query parameter (passed from client)
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('user_id') || 'anonymous';
    
    const { data, error } = await supabase
      .from('favorites')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch favorites', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      favorites: data || [],
      count: data?.length || 0,
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Save a favorite song
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { track_name, artist_name, collection_name, artwork_url, preview_url, mood } = body;

    // Validate required fields
    if (!track_name || !artist_name || !artwork_url || !preview_url) {
      return NextResponse.json(
        { error: 'Missing required fields: track_name, artist_name, artwork_url, preview_url' },
        { status: 400 }
      );
    }

    // Get user_id from request body
    const userId = body.user_id || 'anonymous';

    const favoriteSong: FavoriteSong = {
      user_id: userId,
      track_name,
      artist_name,
      collection_name: collection_name || '',
      artwork_url,
      preview_url,
      mood: mood || 'unknown',
    };

    const { data, error } = await supabase
      .from('favorites')
      .insert([favoriteSong])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to save favorite', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      favorite: data,
    }, { status: 201 });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE - Remove a favorite song
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required parameter: id' },
        { status: 400 }
      );
    }

    // Get user_id from query parameter
    const userId = searchParams.get('user_id') || 'anonymous';

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to delete favorite', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Favorite removed successfully',
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

