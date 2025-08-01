# 🧠 Mental Health Tracker - WellnessFlow

A modern, comprehensive mental health and wellness tracking application built with Next.js, TypeScript, and Tailwind CSS. Track your emotional wellness, receive AI-powered insights, and visualize your wellness journey.

## ✨ Features

### 🎯 Core Functionality
- **Emotional State Tracking**: Monitor daily emotional states with beautiful visual indicators
- **Vitality & Stress Monitoring**: Track energy levels and stress with intuitive sliders
- **Activity Engagement**: Log daily activities and life events
- **Rest & Sleep Tracking**: Monitor sleep patterns and rest hours
- **Daily Notes**: Add personal reflections and notes

### 🤖 AI-Powered Insights
- **Smart Analytics**: AI-driven insights based on your emotional patterns
- **Personalized Recommendations**: Get tailored wellness suggestions
- **Trend Analysis**: Visualize your wellness journey over time
- **Predictive Insights**: Understand patterns in your emotional wellness

### 📊 Analytics & Visualization
- **Interactive Dashboards**: Beautiful charts and graphs
- **Wellness Reports**: Comprehensive emotional state analysis
- **Progress Tracking**: Monitor your wellness journey
- **Data Export**: Access your wellness data

### 🔒 Privacy & Security
- **Complete Privacy**: Your data stays private and secure
- **Local Storage**: Data stored locally by default
- **Encrypted Communication**: Secure API endpoints
- **User Control**: Full control over your personal data

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Icons**: Lucide React
- **Database**: MongoDB (with Supabase integration)
- **Authentication**: Magic Link authentication
- **AI Integration**: OpenAI API for insights
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mental-health-tracker.git
   cd mental-health-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   MONGODB_URI=your_mongodb_connection_string
   
   # Supabase (optional)
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # OpenAI (for AI insights)
   OPENAI_API_KEY=your_openai_api_key
   
   # Authentication
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
Mental_Health_Tracker/
├── app/                    # Next.js 14 app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── MoodTracker.tsx    # Main wellness tracker
│   ├── MoodHistory.tsx    # Wellness history
│   ├── DashboardStats.tsx # Analytics dashboard
│   ├── EmotionalStateReport.tsx # Wellness reports
│   ├── AIInsights.tsx     # AI-powered insights
│   ├── HealthAIChatbot.tsx # AI chatbot
│   └── HealthRecommendations.tsx # Wellness guidance
├── lib/                   # Utility libraries
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## 🎨 Key Components

### Wellness Tracker
The main component for daily wellness tracking with:
- Emotional state selection
- Vitality and stress level sliders
- Activity engagement tracking
- Rest and sleep monitoring
- Daily notes and reflections

### Smart Insights
AI-powered wellness insights providing:
- Pattern recognition
- Personalized recommendations
- Trend analysis
- Predictive wellness insights

### Analytics Dashboard
Comprehensive analytics with:
- Interactive charts and graphs
- Wellness trend visualization
- Progress tracking
- Data export capabilities

## 🔧 Configuration

### Environment Variables
- `MONGODB_URI`: MongoDB connection string
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anonymous key
- `OPENAI_API_KEY`: OpenAI API key for AI insights
- `NEXTAUTH_SECRET`: NextAuth.js secret
- `NEXTAUTH_URL`: NextAuth.js URL

### Customization
The application is highly customizable through:
- Tailwind CSS configuration
- Component props and themes
- API endpoint customization
- Database schema modifications

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the beautiful styling
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide React](https://lucide.dev/) for the beautiful icons
- [OpenAI](https://openai.com/) for AI-powered insights

## 📞 Support

If you have any questions or need support:
- Open an issue on GitHub
- Check the documentation
- Contact the maintainers

---

**Made with ❤️ for better mental health and wellness** 