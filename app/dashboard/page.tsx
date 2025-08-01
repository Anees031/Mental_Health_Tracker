'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, BarChart3, FileText, Clock, ChevronRight, Heart, Sparkles, TrendingUp, Activity, Zap } from 'lucide-react';
import WellnessTracker from '@/components/MoodTracker';
import WellnessHistory from '@/components/MoodHistory';
import SmartInsights from '@/components/AIInsights';
import WellnessAnalytics from '@/components/DashboardStats';
import WellnessReport from '@/components/EmotionalStateReport';
import WellnessChatbot from '@/components/HealthAIChatbot';
import WellnessGuidance from '@/components/HealthRecommendations';

export default function WellnessDashboard() {
  const [activeTab, setActiveTab] = useState<'tracker' | 'history' | 'insights' | 'analytics' | 'report' | 'guidance'>('tracker');
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const tabs = [
    { id: 'tracker', label: 'Wellness Tracker', icon: Brain, color: 'from-indigo-500 to-indigo-600' },
    { id: 'history', label: 'Wellness History', icon: Clock, color: 'from-cyan-500 to-cyan-600' },
    { id: 'insights', label: 'Smart Insights', icon: Sparkles, color: 'from-rose-500 to-rose-600' },
    { id: 'analytics', label: 'Wellness Analytics', icon: BarChart3, color: 'from-teal-500 to-teal-600' },
    { id: 'report', label: 'Wellness Report', icon: FileText, color: 'from-orange-500 to-orange-600' },
    { id: 'guidance', label: 'Wellness Guidance', icon: Heart, color: 'from-emerald-500 to-emerald-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-indigo-300/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>



      {/* Modern Header */}
      <div className="glass-effect border-b border-white/20 safe-area-top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div 
                className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-800 rounded-2xl flex items-center justify-center shadow-glow"
                whileHover={{ 
                  scale: 1.1, 
                  rotate: 5,
                  boxShadow: "0 0 30px rgba(99, 102, 241, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </motion.div>
              <div className="flex-1 min-w-0">
                <motion.h1 
                  className="text-xl sm:text-2xl font-bold text-slate-900 truncate"
                  whileHover={{ scale: 1.02 }}
                >
                  WellnessFlow Dashboard
                </motion.h1>
                <p className="text-sm sm:text-base text-slate-600 truncate">Track your emotional wellness journey</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div 
                className="flex items-center space-x-1 bg-gradient-to-r from-emerald-100 to-emerald-200 px-3 py-1.5 rounded-full"
                whileHover={{ scale: 1.05 }}
                animate={{ 
                  boxShadow: ["0 0 0 rgba(16, 185, 129, 0.4)", "0 0 20px rgba(16, 185, 129, 0.4)", "0 0 0 rgba(16, 185, 129, 0.4)"]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Activity className="w-4 h-4 text-emerald-600" />
                </motion.div>
                <span className="text-xs font-medium text-emerald-700">Active</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modern Tab Navigation */}
      <div className="glass-effect border-b border-white/20 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-3 py-4 min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  onHoverStart={() => setHoveredTab(tab.id)}
                  onHoverEnd={() => setHoveredTab(null)}
                  className={`flex items-center space-x-3 px-5 py-3 text-sm font-medium rounded-xl transition-all duration-300 whitespace-nowrap touch-target ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-md border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isActive ? 'bg-slate-100' : 'bg-slate-100'
                    }`}
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: 5,
                      boxShadow: "0 0 15px rgba(99, 102, 241, 0.3)"
                    }}
                    animate={hoveredTab === tab.id ? { scale: 1.1 } : { scale: 1 }}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.div>
                  <span className="text-sm font-medium">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[
            { label: 'Wellness Streak', value: '7 days', icon: Zap, color: 'from-yellow-500 to-orange-500' },
            { label: 'Avg Wellness', value: 'Good', icon: TrendingUp, color: 'from-emerald-500 to-emerald-600' },
            { label: 'This Week', value: '+15%', icon: Activity, color: 'from-cyan-500 to-cyan-600' },
            { label: 'Smart Insights', value: '3 new', icon: Sparkles, color: 'from-indigo-500 to-indigo-600' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:shadow-lg transition-all duration-200 hover-lift"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center space-x-3">
                <motion.div 
                  className={`w-8 h-8 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 10,
                    boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)"
                  }}
                >
                  <stat.icon className="w-4 h-4 text-white" />
                </motion.div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 truncate">{stat.label}</p>
                  <p className="text-sm font-bold text-slate-900 truncate">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding-compact">
        <AnimatePresence mode="wait">
          {activeTab === 'tracker' && (
            <motion.div
              key="tracker"
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <WellnessTracker />
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <WellnessHistory />
            </motion.div>
          )}

          {activeTab === 'insights' && (
            <motion.div
              key="insights"
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <SmartInsights userId="demo-user" />
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <WellnessAnalytics />
            </motion.div>
          )}

          {activeTab === 'report' && (
            <motion.div
              key="report"
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <WellnessReport />
            </motion.div>
          )}

          {activeTab === 'guidance' && (
            <motion.div
              key="guidance"
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <WellnessGuidance />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Wellness AI Chatbot */}
      <WellnessChatbot />
    </div>
  );
} 