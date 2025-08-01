import { NextRequest, NextResponse } from 'next/server';
import { mongodb } from '@/lib/mongodb';

interface MoodEntry {
  _id: string;
  user_id: string;
  mood_level: string | number;
  energy_level: number;
  sleep_hours: number;
  stress_level: number;
  activities: string[];
  notes: string;
  created_at: string;
  updated_at: string;
}

interface DashboardStats {
  currentStreak: number;
  totalEntries: number;
  averageMood: number;
  mostCommonActivities: { activity: string; count: number }[];
  averageEnergy: number;
  averageSleep: number;
  averageStress: number;
}

function calculateStats(entries: MoodEntry[]): DashboardStats {
  if (entries.length === 0) {
    return {
      currentStreak: 0,
      totalEntries: 0,
      averageMood: 0,
      mostCommonActivities: [],
      averageEnergy: 0,
      averageSleep: 0,
      averageStress: 0
    };
  }

  // Calculate current streak (consecutive days with entries)
  const sortedEntries = entries.sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
  
  let currentStreak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < sortedEntries.length; i++) {
    const entryDate = new Date(sortedEntries[i].created_at);
    entryDate.setHours(0, 0, 0, 0);
    
    const daysDiff = Math.floor((today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === currentStreak) {
      currentStreak++;
    } else {
      break;
    }
  }

  // Calculate averages
  const totalEnergy = entries.reduce((sum, entry) => sum + entry.energy_level, 0);
  const totalSleep = entries.reduce((sum, entry) => sum + entry.sleep_hours, 0);
  const totalStress = entries.reduce((sum, entry) => sum + entry.stress_level, 0);
  
  const averageEnergy = Math.round((totalEnergy / entries.length) * 10) / 10;
  const averageSleep = Math.round((totalSleep / entries.length) * 10) / 10;
  const averageStress = Math.round((totalStress / entries.length) * 10) / 10;

  // Calculate average mood (convert string moods to numbers)
  const moodValues = entries.map(entry => {
    if (typeof entry.mood_level === 'string') {
      switch (entry.mood_level) {
        case 'excellent': return 10;
        case 'good': return 8;
        case 'okay': return 6;
        case 'bad': return 4;
        case 'terrible': return 2;
        default: return 5;
      }
    }
    return Number(entry.mood_level);
  });
  
  const averageMood = Math.round((moodValues.reduce((sum, val) => sum + val, 0) / entries.length) * 10) / 10;

  // Calculate most common activities
  const activityCounts: { [key: string]: number } = {};
  entries.forEach(entry => {
    entry.activities.forEach(activity => {
      activityCounts[activity] = (activityCounts[activity] || 0) + 1;
    });
  });
  
  const mostCommonActivities = Object.entries(activityCounts)
    .map(([activity, count]) => ({ activity, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    currentStreak,
    totalEntries: entries.length,
    averageMood,
    mostCommonActivities,
    averageEnergy,
    averageSleep,
    averageStress
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const user_id = searchParams.get('user_id');

    if (!user_id) {
      return NextResponse.json(
        { error: 'user_id is required' },
        { status: 400 }
      );
    }

    // Fetch entries from MongoDB
    const entries = await mongodb.getMoodEntries(user_id, 100);
    
    // Calculate statistics
    const stats = calculateStats(entries as unknown as MoodEntry[]);

    return NextResponse.json({
      success: true,
      stats,
      entries_count: entries.length
    });

  } catch (error) {
    console.error('Analytics API Error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate analytics' },
      { status: 500 }
    );
  }
} 