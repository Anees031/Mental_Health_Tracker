import { NextRequest, NextResponse } from 'next/server';
import { mongodb } from '@/lib/mongodb';

// In-memory storage as fallback
const memoryStorage: { [key: string]: any[] } = {};

export async function POST(request: NextRequest) {
  try {
    console.log('=== MOOD API CALLED ===');
    
    const body = await request.json();
    console.log('Received data:', body);
    
    const { user_id, mood_level, energy_level, sleep_hours, stress_level, activities, notes } = body;

    // Validate required fields
    if (!user_id || mood_level === undefined) {
      console.error('Missing required fields');
      return NextResponse.json(
        { error: 'user_id and mood_level are required' },
        { status: 400 }
      );
    }

    // Create the mood entry
    const moodEntry = {
      user_id,
      mood: mood_level,
      energy_level: energy_level || 5,
      sleep_hours: sleep_hours || 7,
      stress_level: stress_level || 5,
      activities: activities || [],
      notes: notes || '',
    };

    // Save to MongoDB
    let savedEntry;
    try {
      console.log('Saving to MongoDB...');
      savedEntry = await mongodb.createMoodEntry(moodEntry);
      console.log('Successfully saved to MongoDB:', savedEntry);
    } catch (error) {
      console.log('MongoDB save failed, using in-memory storage. Error:', error);
      // Fallback to in-memory storage
      const fallbackEntry = {
        id: Math.random().toString(36).substr(2, 9),
        ...moodEntry,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      if (!memoryStorage[user_id]) {
        memoryStorage[user_id] = [];
      }
      memoryStorage[user_id].push(fallbackEntry);
      savedEntry = fallbackEntry;
    }

    return NextResponse.json({
      success: true,
      message: 'Mood entry saved successfully',
      mood_entry: savedEntry,
    });
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to save mood entry' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const user_id = searchParams.get('user_id');
    const limit = parseInt(searchParams.get('limit') || '50');

    console.log('=== GET MOOD ENTRIES ===');
    console.log('User ID:', user_id);
    console.log('Limit:', limit);

    if (!user_id) {
      return NextResponse.json(
        { error: 'user_id is required' },
        { status: 400 }
      );
    }

    let entries: any[] = [];
    try {
      console.log('Attempting to fetch from MongoDB...');
      entries = await mongodb.getMoodEntries(user_id, limit);
      console.log('MongoDB entries fetched:', entries.length);
    } catch (error) {
      console.log('MongoDB not available, using in-memory storage. Error:', error);
      // Use in-memory storage as fallback
      entries = memoryStorage[user_id] || [];
      entries = entries.slice(0, limit);
      console.log('In-memory entries:', entries.length);
    }

    console.log('Final entries to return:', entries.length);

    // Generate AI insights if we have entries
    let patternAnalysis = null;
    if (entries.length > 0) {
      try {
        // Use our new AI insights endpoint
        const aiResponse = await fetch(`${request.nextUrl.origin}/api/ai/insights`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user_id,
            moodEntries: entries
          })
        });
        
        if (aiResponse.ok) {
          const aiData = await aiResponse.json();
          patternAnalysis = {
            success: true,
            insights: aiData.insights || [],
            recommendations: aiData.recommendations || []
          };
        } else {
          console.log('AI insights not available');
          patternAnalysis = { success: false, error: 'AI insights unavailable' };
        }
      } catch (error) {
        console.log('Pattern analysis not available:', error);
        patternAnalysis = { success: false, error: 'Pattern analysis failed' };
      }
    }

    return NextResponse.json({
      success: true,
      entries,
      pattern_analysis: patternAnalysis,
    });
  } catch (error) {
    console.error('Error fetching mood entries:', error);
    return NextResponse.json(
      { error: 'Failed to fetch mood entries' },
      { status: 500 }
    );
  }
} 