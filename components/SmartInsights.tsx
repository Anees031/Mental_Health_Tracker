'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Zap, 
  Lightbulb, 
  TrendingUp, 
  Heart,
  Star,
  Target,
  Activity,
  Clock,
  Moon,
  Coffee,
  Music,
  BookOpen,
  Users,
  Shield,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  RefreshCw,
  Flame,
  Droplets,
  Wind,
  Sun,
  Rainbow,
  Mountain,
  Leaf,
  Crown,
  Rocket,
  Cloud,
  Gem,
  Diamond
} from 'lucide-react';

interface InsightData {
  id: string;
  title: string;
  description: string;
  confidence: number;
  category: 'discovery' | 'guidance' | 'milestone' | 'alert';
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  tag: string;
  impact: 'high' | 'medium' | 'low';
  gradient: string;
  glowColor: string;
  energy: string;
}

export default function SmartInsights() {
  const [activeTab, setActiveTab] = useState<'insights' | 'trends' | 'guidance' | 'alerts'>('insights');
  const [hoveredInsight, setHoveredInsight] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const insights: InsightData[] = [
    {
      id: 'rest-connection',
      title: 'Rest Quality Harmony',
      description: 'Your emotional balance shows remarkable enhancement when you achieve 7-8 hours of quality rest. Consider maintaining this rest rhythm for optimal wellness.',
      confidence: 89,
      category: 'discovery',
      icon: Moon,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      tag: 'DISCOVERY',
      impact: 'high',
      gradient: 'from-blue-400 via-blue-500 to-indigo-600',
      glowColor: 'rgba(59, 130, 246, 0.5)',
      energy: 'Calm'
    },
    {
      id: 'movement-vitality',
      title: 'Movement Energy Boost',
      description: 'Physical movement consistently enhances your emotional state. Aim for 3-4 movement sessions weekly for sustained vitality.',
      confidence: 76,
      category: 'guidance',
      icon: Activity,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      tag: 'GUIDANCE',
      impact: 'medium',
      gradient: 'from-emerald-400 via-emerald-500 to-teal-600',
      glowColor: 'rgba(16, 185, 129, 0.5)',
      energy: 'Energetic'
    },
    {
      id: 'tracking-journey',
      title: 'Consistent Wellness Path',
      description: 'Outstanding commitment to your wellness tracking journey! This dedication helps uncover meaningful patterns in your emotional landscape.',
      confidence: 94,
      category: 'milestone',
      icon: Star,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50',
      tag: 'MILESTONE',
      impact: 'high',
      gradient: 'from-amber-400 via-amber-500 to-orange-600',
      glowColor: 'rgba(245, 158, 11, 0.5)',
      energy: 'Achievement'
    },
    {
      id: 'social-wellness',
      title: 'Social Connection Boost',
      description: 'Your emotional state significantly improves after social interactions. Consider scheduling regular connection time with loved ones.',
      confidence: 82,
      category: 'discovery',
      icon: Users,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      tag: 'INSIGHT',
      impact: 'medium',
      gradient: 'from-purple-400 via-purple-500 to-violet-600',
      glowColor: 'rgba(147, 51, 234, 0.5)',
      energy: 'Connected'
    },
    {
      id: 'stress-pattern',
      title: 'Stress Response Pattern',
      description: 'You tend to experience higher stress levels during mid-week. Consider implementing relaxation techniques on Tuesdays and Wednesdays.',
      confidence: 71,
      category: 'guidance',
      icon: Shield,
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-50',
      tag: 'STRATEGY',
      impact: 'high',
      gradient: 'from-rose-400 via-rose-500 to-pink-600',
      glowColor: 'rgba(244, 63, 94, 0.5)',
      energy: 'Protected'
    },
    {
      id: 'morning-ritual',
      title: 'Morning Wellness Ritual',
      description: 'Your emotional state is most positive when you start your day with a calming morning routine. Consider establishing a consistent morning practice.',
      confidence: 68,
      category: 'guidance',
      icon: Coffee,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      tag: 'HABIT',
      impact: 'medium',
      gradient: 'from-orange-400 via-orange-500 to-red-600',
      glowColor: 'rgba(249, 115, 22, 0.5)',
      energy: 'Focused'
    }
  ];

  const tabs = [
    { id: 'insights', label: 'Insights', icon: Sparkles, color: 'from-indigo-500 to-purple-600' },
    { id: 'trends', label: 'Trends', icon: TrendingUp, color: 'from-blue-500 to-cyan-600' },
    { id: 'guidance', label: 'Guidance', icon: Lightbulb, color: 'from-amber-500 to-orange-600' },
    { id: 'alerts', label: 'Alerts', icon: Shield, color: 'from-emerald-500 to-teal-600' }
  ];

  const handleAnalyzeData = async () => {
    setIsAnalyzing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsAnalyzing(false);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-emerald-600 bg-emerald-100 border-emerald-200';
      case 'medium': return 'text-amber-600 bg-amber-100 border-amber-200';
      case 'low': return 'text-slate-600 bg-slate-100 border-slate-200';
      default: return 'text-slate-600 bg-slate-100 border-slate-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.1, 0.9, 0.1],
              scale: [1, 2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 8,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* Glowing background */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-3xl" />
        
        <div className="relative flex items-center justify-between p-8 bg-white/90 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl">
          <div className="flex items-center space-x-4">
            <motion.div 
              className="w-20 h-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl flex items-center justify-center shadow-2xl"
              whileHover={{ 
                scale: 1.2, 
                rotate: 20,
                boxShadow: "0 0 50px rgba(99, 102, 241, 0.7)"
              }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                boxShadow: [
                  "0 0 30px rgba(99, 102, 241, 0.5)",
                  "0 0 50px rgba(99, 102, 241, 0.7)",
                  "0 0 30px rgba(99, 102, 241, 0.5)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
            <div>
              <motion.h2 
                className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                Smart Insights
              </motion.h2>
              <p className="text-slate-600 text-xl">Personalized wellness analysis and guidance</p>
            </div>
          </div>
          
          <motion.button
            onClick={handleAnalyzeData}
            disabled={isAnalyzing}
            className="relative px-8 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden group text-lg"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            
            <div className="relative flex items-center space-x-3">
              {isAnalyzing ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <RefreshCw className="w-6 h-6" />
                </motion.div>
              ) : (
                <Zap className="w-6 h-6" />
              )}
              <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Data'}</span>
            </div>
          </motion.button>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <div className="bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 rounded-3xl p-3 shadow-xl border border-white/50">
          <div className="flex space-x-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  onHoverStart={() => setHoveredTab(tab.id)}
                  onHoverEnd={() => setHoveredTab(null)}
                  className={`relative flex items-center space-x-3 px-8 py-4 rounded-2xl text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-lg border border-white/50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Active tab glow */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl"
                      layoutId="activeTab"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  <motion.div 
                    className={`relative w-10 h-10 rounded-xl flex items-center justify-center ${
                      isActive ? 'bg-gradient-to-br from-indigo-500 to-purple-600' : 'bg-slate-200'
                    }`}
                    whileHover={{ scale: 1.3, rotate: 15 }}
                    animate={hoveredTab === tab.id ? { scale: 1.2 } : { scale: 1 }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.div>
                  <span className="relative text-base">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'insights' && (
          <motion.div
            key="insights"
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="space-y-6"
          >
            {insights.map((insight, index) => {
              const Icon = insight.icon;
              return (
                <motion.div
                  key={insight.id}
                  className="relative group"
                  whileHover={{ scale: 1.02, y: -8 }}
                  onHoverStart={() => setHoveredInsight(insight.id)}
                  onHoverEnd={() => setHoveredInsight(null)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  {/* Glowing background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl blur-xl"
                    animate={hoveredInsight === insight.id ? { opacity: 0.8 } : { opacity: 0.3 }}
                  />
                  
                  <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-300">
                    <div className="flex items-start space-x-8">
                      <motion.div 
                        className={`w-20 h-20 bg-gradient-to-br ${insight.gradient} rounded-3xl flex items-center justify-center shadow-2xl relative overflow-hidden`}
                        whileHover={{ 
                          scale: 1.3, 
                          rotate: 20,
                          boxShadow: `0 0 40px ${insight.glowColor}`
                        }}
                        animate={hoveredInsight === insight.id ? { scale: 1.2 } : { scale: 1 }}
                      >
                        {/* Icon glow */}
                        <div className="absolute inset-0 bg-white/20 rounded-3xl" />
                        <Icon className="w-10 h-10 text-white relative z-10" />
                      </motion.div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-4">
                          <motion.h3 
                            className="text-2xl font-bold text-slate-900"
                            whileHover={{ scale: 1.02 }}
                          >
                            {insight.title}
                          </motion.h3>
                          <motion.div
                            className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                          >
                            {insight.confidence}%
                          </motion.div>
                        </div>
                        
                        <p className="text-slate-600 mb-6 leading-relaxed text-lg">
                          {insight.description}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <span className={`px-5 py-3 rounded-full text-sm font-bold ${insight.bgColor} text-slate-700 border border-slate-200 shadow-lg`}>
                              {insight.tag}
                            </span>
                            <span className={`px-4 py-3 rounded-full text-sm font-semibold border ${getImpactColor(insight.impact)} shadow-lg`}>
                              {insight.impact.toUpperCase()} IMPACT
                            </span>
                            <span className="px-4 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-200 shadow-lg">
                              {insight.energy}
                            </span>
                          </div>
                          
                          <motion.button
                            className="p-4 text-slate-400 hover:text-indigo-600 transition-colors bg-white/50 rounded-2xl hover:bg-white/80 shadow-lg"
                            whileHover={{ scale: 1.2, rotate: 15 }}
                          >
                            <ArrowRight className="w-6 h-6" />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {activeTab === 'trends' && (
          <motion.div
            key="trends"
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-center py-20"
          >
            <motion.div
              className="w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <TrendingUp className="w-16 h-16 text-white" />
            </motion.div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Trend Analysis</h3>
            <p className="text-slate-600 text-xl">Discover meaningful patterns in your wellness journey</p>
          </motion.div>
        )}

        {activeTab === 'guidance' && (
          <motion.div
            key="guidance"
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-center py-20"
          >
            <motion.div
              className="w-32 h-32 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl"
              animate={{ scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Lightbulb className="w-16 h-16 text-white" />
            </motion.div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Smart Guidance</h3>
            <p className="text-slate-600 text-xl">Personalized suggestions for your wellness journey</p>
          </motion.div>
        )}

        {activeTab === 'alerts' && (
          <motion.div
            key="alerts"
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-center py-20"
          >
            <motion.div
              className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Shield className="w-16 h-16 text-white" />
            </motion.div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Wellness Alerts</h3>
            <p className="text-slate-600 text-xl">Resources and guidance for your emotional wellness</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
} 