'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Smile, Meh, Frown, Zap, Moon, Battery, Activity, FileText, Loader2 } from 'lucide-react';

interface WellnessData {
  emotionalState: 'excellent' | 'good' | 'okay' | 'bad' | 'terrible';
  vitalityLevel: number;
  restHours: number;
  stressLevel: number;
  lifeActivities: string[];
  dailyNotes: string;
}

const LIFE_ACTIVITY_OPTIONS = [
  { id: 'exercise', label: 'Physical Activity', category: 'exercise' },
  { id: 'social', label: 'Social Connection', category: 'social' },
  { id: 'work', label: 'Professional Work', category: 'work' },
  { id: 'hobby', label: 'Personal Interests', category: 'hobby' },
  { id: 'self-care', label: 'Self-Care Time', category: 'self-care' },
  { id: 'diet', label: 'Nutrition & Diet', category: 'diet' },
  { id: 'meditation', label: 'Mindfulness Practice', category: 'self-care' },
  { id: 'reading', label: 'Reading & Learning', category: 'hobby' },
  { id: 'music', label: 'Music & Arts', category: 'hobby' },
  { id: 'outdoors', label: 'Outdoor Activities', category: 'exercise' },
  { id: 'family', label: 'Family Time', category: 'social' },
  { id: 'friends', label: 'Friend Connections', category: 'social' }
];

export default function WellnessTracker() {
  const [wellnessData, setWellnessData] = useState<WellnessData>({
    emotionalState: 'excellent',
    vitalityLevel: 5,
    restHours: 7,
    stressLevel: 5,
    lifeActivities: [],
    dailyNotes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [hoveredEmotion, setHoveredEmotion] = useState<string | null>(null);
  const [hoveredActivity, setHoveredActivity] = useState<string | null>(null);

  const emotionalStates = [
    { id: 'excellent', label: 'Excellent', icon: Heart, color: 'from-emerald-500 to-emerald-600', bgColor: 'bg-emerald-50' },
    { id: 'good', label: 'Good', icon: Smile, color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-50' },
    { id: 'okay', label: 'Okay', icon: Meh, color: 'from-yellow-500 to-yellow-600', bgColor: 'bg-yellow-50' },
    { id: 'bad', label: 'Bad', icon: Frown, color: 'from-orange-500 to-orange-600', bgColor: 'bg-orange-50' },
    { id: 'terrible', label: 'Terrible', icon: Zap, color: 'from-red-500 to-red-600', bgColor: 'bg-red-50' }
  ];

  const handleEmotionalStateSelect = (state: WellnessData['emotionalState']) => {
    setWellnessData(prev => ({ ...prev, emotionalState: state }));
  };

  const handleVitalityChange = (level: number) => {
    setWellnessData(prev => ({ ...prev, vitalityLevel: level }));
  };

  const handleRestChange = (hours: number) => {
    setWellnessData(prev => ({ ...prev, restHours: hours }));
  };

  const handleStressChange = (level: number) => {
    setWellnessData(prev => ({ ...prev, stressLevel: level }));
  };

  const handleActivityToggle = (activityId: string) => {
    setWellnessData(prev => ({
      ...prev,
      lifeActivities: prev.lifeActivities.includes(activityId)
        ? prev.lifeActivities.filter(id => id !== activityId)
        : [...prev.lifeActivities, activityId]
    }));
  };

  const handleNotesChange = (notes: string) => {
    setWellnessData(prev => ({ ...prev, dailyNotes: notes }));
  };

  const validateForm = (): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (!wellnessData.emotionalState) {
      errors.push('Please select your emotional state');
    }
    
    if (wellnessData.restHours < 0 || wellnessData.restHours > 24) {
      errors.push('Rest hours must be between 0 and 24');
    }
    
    if (wellnessData.vitalityLevel < 1 || wellnessData.vitalityLevel > 10) {
      errors.push('Vitality level must be between 1 and 10');
    }
    
    if (wellnessData.stressLevel < 1 || wellnessData.stressLevel > 10) {
      errors.push('Stress level must be between 1 and 10');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  };

  const handleSubmit = async () => {
    const validation = validateForm();
    if (!validation.isValid) {
      console.error('Validation errors:', validation.errors);
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Get user ID from localStorage or use a default for demo
      const userId = localStorage.getItem('user_id') || 'demo-user-' + Date.now();
      
      // Convert emotional state to mood level (1-5 scale)
      const moodLevelMap = {
        'excellent': 5,
        'good': 4,
        'okay': 3,
        'bad': 2,
        'terrible': 1
      };
      
      // Convert activities to proper format
      const activityLabels = wellnessData.lifeActivities.map(id => {
        const activity = LIFE_ACTIVITY_OPTIONS.find(opt => opt.id === id);
        return activity ? activity.label : id;
      });
      
      const response = await fetch('/api/mood', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          mood_level: moodLevelMap[wellnessData.emotionalState],
          energy_level: wellnessData.vitalityLevel,
          sleep_hours: wellnessData.restHours,
          stress_level: wellnessData.stressLevel,
          activities: activityLabels,
          notes: wellnessData.dailyNotes,
          timestamp: new Date().toISOString()
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        // Reset form after successful submission
        setTimeout(() => {
          setWellnessData({
            emotionalState: 'excellent',
            vitalityLevel: 5,
            restHours: 7,
            stressLevel: 5,
            lifeActivities: [],
            dailyNotes: ''
          });
          setSubmitStatus('idle');
        }, 2000);
      } else {
        console.error('API Error:', data);
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting wellness data:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 relative z-10">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-indigo-200/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.1, 0.5, 0.1],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.h2 
          className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2"
          whileHover={{ scale: 1.02 }}
        >
          How are you feeling today?
        </motion.h2>
        <p className="text-slate-600">Track your daily emotional wellness and life activities</p>
      </motion.div>

      {/* Emotional State Selection */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card hover-lift"
      >
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-4">
          What's your emotional state right now?
        </h3>
        

        
        <div className="grid grid-cols-5 gap-3 sm:gap-4">
          {emotionalStates.map((state, index) => {
            const Icon = state.icon;
            const isSelected = wellnessData.emotionalState === state.id;
            
            return (
              <button
                key={state.id}
                onClick={() => handleEmotionalStateSelect(state.id as WellnessData['emotionalState'])}
                onMouseEnter={() => setHoveredEmotion(state.id)}
                onMouseLeave={() => setHoveredEmotion(null)}
                className={`flex flex-col items-center space-y-2 p-3 sm:p-4 rounded-2xl transition-all duration-300 cursor-pointer select-none ${
                  isSelected 
                    ? `bg-gradient-to-br ${state.color} text-white shadow-lg` 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
                style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
              >
                <div 
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isSelected ? 'bg-white/20' : 'bg-white'
                  }`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-center">
                  {state.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Vitality Level */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card hover-lift"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Battery className="w-5 h-5 text-indigo-600" />
            </motion.div>
            <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
              Vitality Level
            </h3>
          </div>
          <motion.span 
            className="text-2xl font-bold text-indigo-600"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {wellnessData.vitalityLevel}/10
          </motion.span>
        </div>
        
        <div className="space-y-3">
          <div className="relative">
            <input
              type="range"
              min="1"
              max="10"
              value={wellnessData.vitalityLevel}
              onChange={(e) => handleVitalityChange(parseInt(e.target.value))}
              className="w-full h-3 bg-slate-200 rounded-full appearance-none cursor-pointer slider focus-ring"
              style={{
                background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${(wellnessData.vitalityLevel - 1) * 11.11}%, #e2e8f0 ${(wellnessData.vitalityLevel - 1) * 11.11}%, #e2e8f0 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stress Level */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="card hover-lift"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-5 h-5 text-orange-600" />
            </motion.div>
            <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
              Stress Level
            </h3>
          </div>
          <motion.span 
            className="text-2xl font-bold text-orange-600"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {wellnessData.stressLevel}/10
          </motion.span>
        </div>
        
        <div className="space-y-3">
          <div className="relative">
            <input
              type="range"
              min="1"
              max="10"
              value={wellnessData.stressLevel}
              onChange={(e) => handleStressChange(parseInt(e.target.value))}
              className="w-full h-3 bg-slate-200 rounded-full appearance-none cursor-pointer slider-orange focus-ring"
              style={{
                background: `linear-gradient(to right, #f97316 0%, #f97316 ${(wellnessData.stressLevel - 1) * 11.11}%, #e2e8f0 ${(wellnessData.stressLevel - 1) * 11.11}%, #e2e8f0 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Rest Hours */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card hover-lift"
      >
        <div className="flex items-center space-x-2 mb-4">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Moon className="w-5 h-5 text-indigo-600" />
          </motion.div>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
            How many hours did you rest last night?
          </h3>
        </div>
        
        <div className="flex items-center space-x-3">
          <input
            type="number"
            min="0"
            max="24"
            value={wellnessData.restHours}
            onChange={(e) => {
              const value = parseInt(e.target.value) || 0;
              if (value >= 0 && value <= 24) {
                handleRestChange(value);
              }
            }}
            className="flex-1 input-field text-center text-lg font-semibold focus-ring"
            placeholder="7"
          />
          <span className="text-slate-600 font-medium">hours</span>
        </div>
        {wellnessData.restHours < 6 && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-orange-600 mt-2"
          >
            💡 Consider getting more rest for better wellness
          </motion.p>
        )}
      </motion.div>

      {/* Life Activities */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="card hover-lift"
      >
        <div className="flex items-center space-x-2 mb-4">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Activity className="w-5 h-5 text-blue-600" />
          </motion.div>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
            What life activities did you engage in today?
          </h3>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {LIFE_ACTIVITY_OPTIONS.map((activity) => {
            const isSelected = wellnessData.lifeActivities.includes(activity.id);
            return (
              <button
                key={activity.id}
                onClick={() => handleActivityToggle(activity.id)}
                onMouseEnter={() => setHoveredActivity(activity.id)}
                onMouseLeave={() => setHoveredActivity(null)}
                className={`p-3 sm:p-4 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer select-none ${
                  isSelected
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
              >
                {activity.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Daily Notes */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card hover-lift"
      >
        <div className="flex items-center space-x-2 mb-4">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FileText className="w-5 h-5 text-green-600" />
          </motion.div>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
            Any reflections about your day?
          </h3>
        </div>
        
        <textarea
          value={wellnessData.dailyNotes}
          onChange={(e) => handleNotesChange(e.target.value)}
          placeholder="How was your day? Any highlights, challenges, or insights?"
          className="w-full p-4 border border-slate-200 rounded-xl resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent focus-ring"
          rows={3}
        />
      </motion.div>

      {/* Form Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card hover-lift"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-600">Form Completion</span>
          <span className="text-sm font-bold text-indigo-600">
            {Math.round(wellnessData.emotionalState && wellnessData.restHours > 0 ? 100 : 80)}%
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <motion.div 
            className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${wellnessData.emotionalState && wellnessData.restHours > 0 ? 100 : 80}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`btn-primary w-full ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
        >
          <div className="flex items-center justify-center space-x-2">
            {isSubmitting ? (
              <div className="loading-dots">
                <div></div>
                <div></div>
                <div></div>
              </div>
            ) : (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
            <Heart className="w-5 h-5" />
              </motion.div>
            )}
            <span>
              {isSubmitting ? 'Saving...' : 'Save Today\'s Wellness'}
            </span>
          </div>
        </button>

        {/* Status Messages */}
        <AnimatePresence>
          {submitStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-center"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 0.5 }}
                className="inline-block mr-2"
              >
                ✅
              </motion.div>
              Wellness data saved successfully!
            </motion.div>
          )}

          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-center"
            >
              <motion.div
                animate={{ x: [0, -2, 2, -2, 0] }}
                transition={{ duration: 0.5 }}
                className="inline-block mr-2"
              >
                ❌
              </motion.div>
              <div>
                <p className="font-medium">Failed to save wellness data</p>
                <p className="text-sm mt-1">Please check your connection and try again</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Quick Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {[
          { label: 'Wellness Streak', value: '7 days', color: 'from-emerald-500 to-emerald-600' },
          { label: 'This Week', value: '5/7 days', color: 'from-blue-500 to-blue-600' },
          { label: 'Avg Vitality', value: '7.2/10', color: 'from-indigo-500 to-indigo-600' },
          { label: 'Avg Rest', value: '7.5h', color: 'from-cyan-500 to-cyan-600' }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:shadow-lg transition-all duration-200 hover-lift"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
          >
            <div className="text-center">
              <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
              <motion.p 
                className="text-lg font-bold text-slate-900"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              >
                {stat.value}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}