# MyHealthfinder API Integration

## Overview

This application now integrates with the **MyHealthfinder API** from the U.S. Department of Health and Human Services to provide personalized health recommendations.

## API Details

- **Base URL**: `https://odphp.health.gov/myhealthfinder/api/v4`
- **Access**: Free, no API key required
- **Format**: JSON responses
- **Source**: U.S. Preventive Services Task Force (USPSTF), CDC, and HRSA

## Features Added

### 1. Health Recommendations Component
- **Location**: `components/HealthRecommendations.tsx`
- **Dashboard Tab**: "Health Tips" tab in the dashboard
- **Features**:
  - Personalized recommendations based on age and sex
  - Mental health focused filtering
  - Beautiful card-based UI
  - External links to detailed information
  - Related topics display

### 2. Enhanced Chat Integration
- **Location**: `app/api/chat/route.ts`
- **Features**:
  - Integrates MyHealthfinder recommendations into chat responses
  - Provides official health guidelines in responses
  - Fallback to general mental health advice when API is unavailable

### 3. Health Recommendations API
- **Location**: `app/api/health-recommendations/route.ts`
- **Endpoint**: `/api/health-recommendations`
- **Parameters**:
  - `age`: User's age (default: 25)
  - `sex`: User's sex (default: female)
- **Response**: Filtered mental health recommendations

## Usage Examples

### API Endpoints

```bash
# Get health recommendations for a 25-year-old female
GET /api/health-recommendations?age=25&sex=female

# Chat with health recommendations integration
POST /api/chat
{
  "message": "How can I manage stress?",
  "age": 25,
  "sex": "female"
}
```

### Dashboard Integration

1. Navigate to the dashboard
2. Click the "Health Tips" tab
3. View personalized health recommendations
4. Click "Learn More" for detailed information

## Benefits

✅ **Official Health Guidelines**: Recommendations from trusted U.S. health organizations  
✅ **Personalized**: Based on age and sex demographics  
✅ **Mental Health Focus**: Filtered for mental health and wellness topics  
✅ **Free**: No API key or cost required  
✅ **Reliable**: Government-backed health information  
✅ **Accessible**: Links to detailed, accessible health information  

## Fallback System

If the MyHealthfinder API is unavailable, the system provides:
- Curated mental health recommendations
- General wellness advice
- Professional help guidance
- Stress management tips

## Testing

The integration has been tested and confirmed working:
- ✅ API connectivity verified
- ✅ Response parsing working
- ✅ Dashboard integration functional
- ✅ Chat integration operational
- ✅ Fallback system working

## Future Enhancements

- Add more demographic parameters (pregnancy status, etc.)
- Implement topic-specific filtering
- Add recommendation categories
- Integrate with mood tracking data
- Add recommendation tracking and feedback 