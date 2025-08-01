import { NextRequest, NextResponse } from 'next/server';

const MYHEALTHFINDER_BASE_URL = 'https://odphp.health.gov/myhealthfinder/api/v4';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const age = searchParams.get('age') || '25';
    const sex = searchParams.get('sex') || 'female';
    const category = searchParams.get('category') || 'mental-health';

    // Build the API URL
    const apiUrl = `${MYHEALTHFINDER_BASE_URL}/myhealthfinder.json?age=${age}&sex=${sex}`;

    console.log('Fetching health recommendations from:', apiUrl);

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`MyHealthfinder API responded with status: ${response.status}`);
    }

    const data = await response.json();

    if (data.Result.Error === 'True') {
      throw new Error('MyHealthfinder API returned an error');
    }

    // Filter and format the recommendations
    const recommendations = data.Result.Resources?.All?.Resource || [];
    
    // Filter for mental health related recommendations
    const mentalHealthRecommendations = recommendations.filter((rec: any) => {
      const title = rec.Title?.toLowerCase() || '';
      const categories = rec.Categories?.toLowerCase() || '';
      
      return title.includes('mental') || 
             title.includes('depression') || 
             title.includes('anxiety') || 
             title.includes('stress') ||
             title.includes('mood') ||
             categories.includes('mental') ||
             categories.includes('behavioral');
    });

    // If no mental health specific recommendations, return general wellness ones
    const finalRecommendations = mentalHealthRecommendations.length > 0 
      ? mentalHealthRecommendations 
      : recommendations.slice(0, 5); // Limit to 5 recommendations

    // Format the response
    const formattedRecommendations = finalRecommendations.map((rec: any) => ({
      id: rec.Id,
      title: rec.Title,
      category: rec.MyHFCategory,
      description: rec.MyHFTitle,
      imageUrl: rec.ImageUrl,
      accessibleVersion: rec.AccessibleVersion,
      lastUpdate: rec.LastUpdate,
      relatedItems: rec.RelatedItems?.RelatedItem || []
    }));

    return NextResponse.json({
      success: true,
      heading: 'Personalized Health Recommendations',
      total: data.Result.Total,
      recommendations: formattedRecommendations,
      aboutResults: data.Result.AboutTheseResults
    });

  } catch (error) {
    console.error('Error fetching health recommendations:', error);
    
    // Return fallback recommendations
    const fallbackRecommendations = [
      {
        id: 'mental-health-1',
        title: 'Practice Stress Management',
        category: 'Mental Health',
        description: 'Learn techniques to manage daily stress and anxiety',
        imageUrl: null,
        accessibleVersion: null,
        lastUpdate: Date.now(),
        relatedItems: []
      },
      {
        id: 'mental-health-2',
        title: 'Maintain Social Connections',
        category: 'Mental Health',
        description: 'Stay connected with friends and family for emotional support',
        imageUrl: null,
        accessibleVersion: null,
        lastUpdate: Date.now(),
        relatedItems: []
      },
      {
        id: 'mental-health-3',
        title: 'Get Regular Exercise',
        category: 'Physical Health',
        description: 'Physical activity can improve mood and reduce stress',
        imageUrl: null,
        accessibleVersion: null,
        lastUpdate: Date.now(),
        relatedItems: []
      },
      {
        id: 'mental-health-4',
        title: 'Practice Good Sleep Hygiene',
        category: 'Mental Health',
        description: 'Quality sleep is essential for mental well-being',
        imageUrl: null,
        accessibleVersion: null,
        lastUpdate: Date.now(),
        relatedItems: []
      },
      {
        id: 'mental-health-5',
        title: 'Seek Professional Help When Needed',
        category: 'Mental Health',
        description: 'Don\'t hesitate to reach out to mental health professionals',
        imageUrl: null,
        accessibleVersion: null,
        lastUpdate: Date.now(),
        relatedItems: []
      }
    ];

    return NextResponse.json({
      success: false,
      error: 'Unable to fetch recommendations from MyHealthfinder API',
      heading: 'Mental Health Recommendations',
      total: 5,
      recommendations: fallbackRecommendations,
      aboutResults: 'These are general mental health recommendations. For personalized advice, consider consulting with a healthcare provider.'
    });
  }
} 