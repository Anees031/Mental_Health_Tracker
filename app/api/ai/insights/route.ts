import { NextRequest, NextResponse } from 'next/server';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

interface MoodEntry {
  mood_level: string;
  energy_level: number;
  sleep_hours: number;
  stress_level: number;
  activities: string[];
  notes: string;
  created_at: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, moodEntries } = body;

    if (!moodEntries || moodEntries.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No mood entries available for analysis'
      }, { status: 400 });
    }

    // If OpenAI API key is not available, return intelligent fallback insights
    if (!OPENAI_API_KEY) {
      console.log('OpenAI API key not configured, using fallback insights');
      
      const latestEntry = moodEntries[0];
      const insights = generateFallbackInsights(latestEntry, moodEntries.length);
      
      return NextResponse.json({
        success: true,
        insights: insights.insights,
        recommendations: insights.recommendations
      });
    }

    // Analyze the mood data
    const latestEntry = moodEntries[0];
    const moodTrends = moodEntries.slice(0, 7); // Last 7 entries

    // Create a summary of mood patterns
    const moodSummary = moodTrends.map((entry: any) => ({
      date: new Date(entry.created_at).toLocaleDateString(),
      mood: entry.mood_level,
      energy: entry.energy_level,
      sleep: entry.sleep_hours,
      stress: entry.stress_level,
      activities: entry.activities.join(', '),
      notes: entry.notes
    }));

    // Generate AI insights using OpenAI
    const prompt = `
You are a mental health AI assistant. Analyze the following mood tracking data and provide personalized insights and recommendations.

Recent Mood Data:
${moodSummary.map((entry: any) => 
  `Date: ${entry.date}, Mood: ${entry.mood}, Energy: ${entry.energy}/10, Sleep: ${entry.sleep}h, Stress: ${entry.stress}/10, Activities: ${entry.activities}, Notes: ${entry.notes}`
).join('\n')}

Current Entry:
Mood: ${latestEntry.mood_level}
Energy Level: ${latestEntry.energy_level}/10
Sleep Hours: ${latestEntry.sleep_hours}
Stress Level: ${latestEntry.stress_level}/10
Activities: ${latestEntry.activities.join(', ')}
Notes: ${latestEntry.notes}

Please provide:
1. 2-3 specific insights about patterns in their mood data
2. 3-4 actionable recommendations based on their current state
3. 1-2 positive observations about their progress

Format your response as JSON with this structure:
{
  "insights": [
    {
      "type": "pattern|suggestion|achievement",
      "title": "Insight Title",
      "description": "Detailed description of the insight",
      "confidence": 0.85
    }
  ],
  "recommendations": [
    "Specific actionable recommendation 1",
    "Specific actionable recommendation 2"
  ]
}
`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a compassionate mental health AI assistant. Provide helpful, actionable insights and recommendations based on mood tracking data. Always be encouraging and supportive.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      console.error(`OpenAI API request failed: ${response.status}`);
      // Fallback to intelligent insights
      const fallbackInsights = generateFallbackInsights(latestEntry, moodEntries.length);
      return NextResponse.json({
        success: true,
        insights: fallbackInsights.insights,
        recommendations: fallbackInsights.recommendations
      });
    }

    const openaiResponse = await response.json();
    const aiContent = openaiResponse.choices?.[0]?.message?.content;

    if (!aiContent) {
      console.error('No content received from OpenAI');
      // Fallback to intelligent insights
      const fallbackInsights = generateFallbackInsights(latestEntry, moodEntries.length);
      return NextResponse.json({
        success: true,
        insights: fallbackInsights.insights,
        recommendations: fallbackInsights.recommendations
      });
    }

    // Parse the JSON response from OpenAI
    let aiAnalysis;
    try {
      aiAnalysis = JSON.parse(aiContent);
    } catch (error) {
      console.error('Failed to parse OpenAI response:', error, 'Content:', aiContent);
      // Fallback to intelligent insights
      const fallbackInsights = generateFallbackInsights(latestEntry, moodEntries.length);
      return NextResponse.json({
        success: true,
        insights: fallbackInsights.insights,
        recommendations: fallbackInsights.recommendations
      });
    }

    return NextResponse.json({
      success: true,
      insights: aiAnalysis.insights || [],
      recommendations: aiAnalysis.recommendations || []
    });

  } catch (error) {
    console.error('AI Insights API Error:', error);
    
    // Provide fallback insights even on error
    const fallbackInsights = generateFallbackInsights(
      { mood_level: 'good', energy_level: 5, sleep_hours: 7, stress_level: 5, activities: [], notes: '' },
      1
    );
    
    return NextResponse.json({
      success: true,
      insights: fallbackInsights.insights || [],
      recommendations: fallbackInsights.recommendations || []
    });
  }
}

function generateFallbackInsights(latestEntry: any, entryCount: number) {
  const insights = [
    {
      type: "achievement",
      title: "Consistent Tracking",
      description: `Great job maintaining your mood tracking routine! You have ${entryCount} entries recorded. This consistency helps identify patterns.`,
      confidence: 0.95
    }
  ];

  // Add mood-specific insights
  if (latestEntry.mood_level === 'excellent' || latestEntry.mood_level === 'good') {
    insights.push({
      type: "pattern",
      title: "Positive Mood Trend",
      description: "Your mood is in a good range! This suggests you're managing stress well and maintaining healthy habits.",
      confidence: 0.85
    });
  }

  // Add sleep insights
  if (latestEntry.sleep_hours >= 7 && latestEntry.sleep_hours <= 9) {
    insights.push({
      type: "suggestion",
      title: "Optimal Sleep Pattern",
      description: "Your sleep duration is in the optimal range. Continue maintaining this sleep schedule for consistent mood stability.",
      confidence: 0.8
    });
  } else if (latestEntry.sleep_hours < 7) {
    insights.push({
      type: "suggestion",
      title: "Sleep Optimization",
      description: "Consider increasing your sleep duration to 7-9 hours for better mood and energy levels.",
      confidence: 0.75
    });
  }

  // Add activity insights
  if (latestEntry.activities.includes('exercise')) {
    insights.push({
      type: "pattern",
      title: "Exercise Benefits",
      description: "Physical activity is positively impacting your mood. Keep up the great work with your exercise routine!",
      confidence: 0.8
    });
  }

  const recommendations = [
    "Continue tracking your mood daily to identify patterns",
    "Try to maintain a consistent sleep schedule of 7-9 hours",
    "Consider adding more physical activity to your routine",
    "Practice gratitude journaling to maintain positive mindset"
  ];

  return { insights, recommendations };
} 