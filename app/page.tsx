'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Heart, TrendingUp, Shield, ArrowRight, Mail, User, Bell, Sparkles, CheckCircle, Star, Zap, Target } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const handleMagicLinkLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/auth/magic-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Check your email for the magic link!');
        setEmail('');
      } else {
        setMessage(data.error || 'Error sending magic link. Please try again.');
      }
    } catch (error) {
      setMessage('Error sending magic link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: Brain,
      title: 'Smart Wellness Analytics',
      description: 'Receive personalized insights and actionable recommendations based on your emotional patterns',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: Heart,
      title: 'Emotional Wellness Tracking',
      description: 'Monitor your daily emotional state, vitality levels, and life activities effortlessly',
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-50',
    },
    {
      icon: TrendingUp,
      title: 'Wellness Journey Analytics',
      description: 'Visualize your emotional wellness progression with comprehensive charts and trends',
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-50',
    },
    {
      icon: Shield,
      title: 'Complete Privacy Protection',
      description: 'Your personal data is encrypted and secure. You maintain full control over your information',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
    },
  ];

  const benefits = [
    'Monitor your emotional wellness daily with beautiful visualizations',
    'Receive smart wellness insights and personalized recommendations',
    'Track your emotional wellness journey over time',
    'Access professional wellness guidelines and resources',
    'Connect with wellness professionals when needed',
    'Maintain complete privacy and data security'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-indigo-400/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Modern Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-white/20 safe-area-top">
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
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </motion.div>
              <div>
                <motion.span 
                  className="text-xl sm:text-2xl font-bold text-gradient"
                  whileHover={{ scale: 1.05 }}
                >
                  WellnessFlow
                </motion.span>
                <p className="text-xs text-slate-500">Emotional Wellness Platform</p>
              </div>
            </motion.div>
            <motion.button 
              className="p-3 text-slate-600 hover:text-indigo-600 transition-colors touch-target rounded-xl hover:bg-white/50 hover-lift"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-padding-compact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-100 to-rose-100 px-4 py-2 rounded-full mb-6 hover-lift"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star className="w-4 h-4 text-indigo-600" />
              </motion.div>
              <span className="text-sm font-medium text-indigo-700">AI-Powered Emotional Wellness</span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Welcome to{' '}
              <motion.span 
                className="text-gradient"
                whileHover={{ scale: 1.05 }}
              >
                WellnessFlow
              </motion.span>
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Track your emotional wellness journey with AI-powered insights, beautiful visualizations, and personalized recommendations.
            </motion.p>
          </motion.div>

          {/* Stats Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="card-purple mb-8 sm:mb-12 hover-lift"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Your Wellness Journey</h3>
                <p className="text-slate-600">Track your progress and see real improvements</p>
              </div>
              <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Target className="w-5 h-5 text-indigo-600" />
                </motion.div>
                <span className="text-sm font-medium text-indigo-700">This Week</span>
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Zap className="w-6 h-6 text-yellow-500" />
                </motion.div>
                <p className="text-2xl sm:text-3xl font-bold text-indigo-700">+28%</p>
                <span className="text-sm text-slate-600">Calmer</span>
              </div>
              <div className="flex items-end justify-center space-x-1 sm:space-x-2 h-16 sm:h-20">
                {[60, 80, 45, 90, 70, 85, 75].map((height, index) => (
                  <motion.div
                    key={index}
                    className="w-3 sm:w-4 bg-gradient-to-t from-indigo-400 to-indigo-600 rounded-t-lg transition-all duration-300 hover:from-indigo-500 hover:to-indigo-700"
                    style={{ height: `${height}%` }}
                    whileHover={{ scale: 1.1 }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Login Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="card hover-lift"
          >
            {/* Profile Picture */}
            <div className="flex justify-center mb-6">
              <motion.div 
                className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-indigo-100 via-rose-100 to-indigo-200 rounded-3xl flex items-center justify-center border-4 border-indigo-300 shadow-glow"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(99, 102, 241, 0.4)"
                }}
                transition={{ duration: 0.2 }}
              >
                <User className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-600" />
              </motion.div>
            </div>

            {/* Welcome Message */}
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">Welcome Back</h2>
              <p className="text-slate-600">Sign in to continue your emotional wellness journey</p>
            </div>

            {/* Email Form */}
            <form onSubmit={handleMagicLinkLogin} className="space-y-4">
              <motion.div
                whileFocus={{ scale: 1.02 }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="input-field focus-ring"
                  required
                />
              </motion.div>
              <motion.button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="loading-dots">
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>Send Magic Link</span>
                  </div>
                )}
              </motion.button>
              <AnimatePresence>
                {message && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    className={`text-sm text-center p-3 rounded-xl ${
                      message.includes('Error') 
                        ? 'bg-red-50 text-red-700 border border-red-200' 
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            {/* Privacy Notice */}
            <motion.div 
              className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200 hover-lift"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start space-x-3">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Shield className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                </motion.div>
                <div>
                  <p className="text-sm font-medium text-amber-800 mb-1">Privacy First</p>
                  <p className="text-xs text-amber-700">
                    We use your email only for authentication. No passwords required. Your data is private and secure.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {[true, false, false].map((active, index) => (
              <motion.div
                key={index}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  active ? 'bg-indigo-600 scale-125' : 'bg-slate-300'
                }`}
                whileHover={{ scale: 1.2 }}
                animate={active ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              />
            ))}
          </div>


                    {/* Next Button */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-4"
          >
            <Link href="/dashboard">
              <motion.button 
                className="btn-primary w-full flex items-center justify-center hover-lift"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Get Started</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="ml-2 w-5 h-5" />
                </motion.div>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gradient-to-br from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Everything you need for emotional wellness
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Powerful features designed to help you understand and improve your emotional well-being
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card hover-lift"
                onHoverStart={() => setHoveredFeature(index)}
                onHoverEnd={() => setHoveredFeature(null)}
              >
                <div className="flex items-start space-x-4">
                  <motion.div 
                    className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0`}
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: 5,
                      boxShadow: "0 0 30px rgba(99, 102, 241, 0.4)"
                    }}
                    animate={hoveredFeature === index ? { scale: 1.1 } : { scale: 1 }}
                  >
                    <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Why choose WellnessFlow?
            </h2>
            <p className="text-lg text-slate-600">
              Join thousands of users who have transformed their emotional wellness journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-3 p-4 sm:p-6 rounded-2xl hover:bg-white/50 transition-all duration-200 hover-lift"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                </motion.div>
                <span className="text-slate-700 font-medium text-sm sm:text-base leading-relaxed">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      {/* <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-white/20 px-4 py-4 safe-area-bottom z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-around">
            {[
              { icon: Brain, label: 'Home', active: true },
              { icon: TrendingUp, label: 'Analytics', active: false },
              { icon: Heart, label: 'Chat', active: false }
            ].map((item, index) => (
              <motion.button 
                key={item.label}
                className={`flex flex-col items-center space-y-1 touch-target ${
                  item.active ? 'text-indigo-600' : 'text-slate-400'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center ${
                    item.active ? 'bg-indigo-100 shadow-glow' : 'bg-slate-100'
                  }`}
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: item.active ? "0 0 20px rgba(99, 102, 241, 0.4)" : "0 0 10px rgba(148, 163, 184, 0.3)"
                  }}
                >
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.div>
                <span className="text-xs font-medium">{item.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </nav> */}
    </div>
  );
} 