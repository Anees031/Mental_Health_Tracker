import { NextRequest, NextResponse } from 'next/server';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const MYHEALTHFINDER_BASE_URL = 'https://odphp.health.gov/myhealthfinder/api/v4';

// Enhanced fallback responses with MyHealthfinder integration
const fallbackResponses = {
  greeting: "Hello! I'm your mental health AI assistant. I'm here to help you with mental health questions, provide guidance, and offer support. How can I help you today?",
  stress: "Managing stress is important for mental health. Try deep breathing exercises, take regular breaks, practice mindfulness, and maintain a healthy routine. Remember to reach out to professionals if stress becomes overwhelming.",
  mood: "Improving your mood can start with simple steps: get enough sleep, exercise regularly, connect with loved ones, practice gratitude, and engage in activities you enjoy. Small positive actions can make a big difference.",
  coping: "Good coping strategies include: talking to someone you trust, practicing relaxation techniques, engaging in hobbies, maintaining a routine, and seeking professional help when needed. Everyone's journey is unique.",
  professional: "Consider seeking professional help if you're experiencing persistent sadness, anxiety, changes in sleep or appetite, difficulty functioning, or thoughts of self-harm. Mental health professionals are trained to help.",
  support: "Supporting a friend with mental health challenges involves: listening without judgment, being present, encouraging professional help, offering practical support, and taking care of yourself too.",
  default: "I'm here to support you with mental health questions and concerns. While I can provide general guidance, remember that professional mental health support is always available and valuable."
};

// Function to fetch health recommendations from MyHealthfinder
async function fetchHealthRecommendations(age = 25, sex = 'female') {
  try {
    const response = await fetch(`${MYHEALTHFINDER_BASE_URL}/myhealthfinder.json?age=${age}&sex=${sex}`);
    const data = await response.json();
    
    if (data.Result.Error === 'True') {
      return null;
    }

    const recommendations = data.Result.Resources?.All?.Resource || [];
    const mentalHealthRecommendations = recommendations.filter((rec: any) => {
      const title = rec.Title?.toLowerCase() || '';
      const categories = rec.Categories?.toLowerCase() || '';
      
      return title.includes('mental') || 
             title.includes('depression') || 
             title.includes('anxiety') || 
             title.includes('stress') ||
             title.includes('mood') ||
             title.includes('sleep') ||
             title.includes('exercise') ||
             categories.includes('mental') ||
             categories.includes('behavioral');
    });

    return mentalHealthRecommendations.slice(0, 3); // Return top 3 mental health recommendations
  } catch (error) {
    console.error('Error fetching MyHealthfinder recommendations:', error);
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message, age = 25, sex = 'female' } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Always try to get MyHealthfinder recommendations first
    const healthRecommendations = await fetchHealthRecommendations(age, sex);
    
    // Check if OpenAI API key is configured and has quota
    if (!OPENAI_API_KEY || OPENAI_API_KEY === 'your_openai_api_key_here') {
      console.log('OpenAI API key not configured, using enhanced fallback responses');
      return await generateEnhancedFallbackResponse(message, healthRecommendations);
    }

    // Try OpenAI first, but fallback if quota exceeded
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a compassionate mental health AI assistant. Provide supportive, empathetic responses focused on mental health and wellness. Never give medical diagnosis. Encourage professional help when needed.'
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 300,
          temperature: 0.7,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiResponse = data.choices[0]?.message?.content || fallbackResponses.default;
        
        return NextResponse.json({
          response: aiResponse,
          source: 'openai'
        });
      } else {
        const errorData = await response.json();
        console.error('OpenAI API error:', errorData);
        
        // If quota exceeded or other error, use enhanced fallback
        return await generateEnhancedFallbackResponse(message, healthRecommendations);
      }
    } catch (error) {
      console.error('OpenAI API request failed:', error);
      return await generateEnhancedFallbackResponse(message, healthRecommendations);
    }

  } catch (error) {
    console.error('Chat API error:', error);
    
    return NextResponse.json({
      response: fallbackResponses.default,
      fallback: true,
      source: 'fallback'
    });
  }
}

// Enhanced fallback response generator
async function generateEnhancedFallbackResponse(message: string, healthRecommendations: any) {
  const lowerMessage = message.toLowerCase();
  let response = fallbackResponses.default;
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    response = fallbackResponses.greeting;
  } else if (lowerMessage.includes('stress') || lowerMessage.includes('anxiety')) {
    response = fallbackResponses.stress;
    if (healthRecommendations && healthRecommendations.length > 0) {
      response += `\n\n💡 **Official Health Recommendation**: ${healthRecommendations[0].Title}`;
    }
  } else if (lowerMessage.includes('mood') || lowerMessage.includes('sad') || lowerMessage.includes('depress')) {
    response = fallbackResponses.mood;
    if (healthRecommendations && healthRecommendations.length > 1) {
      response += `\n\n💡 **Official Health Recommendation**: ${healthRecommendations[1]?.Title || healthRecommendations[0]?.Title}`;
    }
  } else if (lowerMessage.includes('coping') || lowerMessage.includes('manage')) {
    response = fallbackResponses.coping;
    if (healthRecommendations && healthRecommendations.length > 0) {
      response += `\n\n💡 **Official Health Recommendation**: ${healthRecommendations[0].Title}`;
    }
  } else if (lowerMessage.includes('professional') || lowerMessage.includes('help') || lowerMessage.includes('therapist')) {
    response = fallbackResponses.professional;
  } else if (lowerMessage.includes('friend') || lowerMessage.includes('support') || lowerMessage.includes('someone')) {
    response = fallbackResponses.support;
  } else if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia')) {
    response = "Good sleep is crucial for mental health. Try establishing a regular sleep schedule, create a relaxing bedtime routine, avoid screens before bed, and keep your bedroom cool and dark. If sleep problems persist, consider talking to a healthcare provider.";
    if (healthRecommendations && healthRecommendations.length > 0) {
      response += `\n\n💡 **Official Health Recommendation**: ${healthRecommendations[0].Title}`;
    }
  } else if (lowerMessage.includes('exercise') || lowerMessage.includes('workout')) {
    response = "Regular exercise is excellent for mental health! It releases endorphins, reduces stress, and improves mood. Start with small, manageable activities like walking, yoga, or dancing. Even 10-15 minutes daily can make a difference.";
    if (healthRecommendations && healthRecommendations.length > 0) {
      response += `\n\n💡 **Official Health Recommendation**: ${healthRecommendations[0].Title}`;
    }
  }

  return NextResponse.json({
    response: response,
    fallback: true,
    source: 'enhanced-fallback',
    healthRecommendations: healthRecommendations
  });
} 