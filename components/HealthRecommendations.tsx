'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, ExternalLink, Calendar, Star, Loader2 } from 'lucide-react';

interface Recommendation {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string | null;
  accessibleVersion: string | null;
  lastUpdate: number;
  relatedItems: any[];
}

interface HealthRecommendationsProps {
  age?: number;
  sex?: string;
}

export default function HealthRecommendations({ age = 25, sex = 'female' }: HealthRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [heading, setHeading] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecommendations();
  }, [age, sex]);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`/api/health-recommendations?age=${age}&sex=${sex}`);
      const data = await response.json();

      if (data.success) {
        setRecommendations(data.recommendations);
        setHeading(data.heading);
      } else {
        setRecommendations(data.recommendations);
        setHeading(data.heading);
        console.log('Using fallback recommendations:', data.error);
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      setError('Unable to load health recommendations');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-6 sm:py-8">
          <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin text-purple-600 mr-2 sm:mr-3" />
          <span className="text-sm sm:text-base text-gray-600">Loading health recommendations...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="text-center py-6 sm:py-8">
          <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-red-400 mx-auto mb-3 sm:mb-4" />
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Unable to Load Recommendations</h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchRecommendations}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center flex-shrink-0">
            <Heart className="w-4 h-4 sm:w-6 sm:h-6 text-purple-600" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Health Recommendations</h2>
            <p className="text-xs sm:text-sm text-gray-600">Personalized health advice for you</p>
          </div>
        </div>
        
        {heading && (
          <div className="bg-purple-50 rounded-xl p-3 sm:p-4 mb-3 sm:mb-4">
            <p className="text-sm sm:text-base text-purple-800 font-medium">{heading}</p>
          </div>
        )}
      </div>

      {/* Recommendations */}
      <div className="space-y-3 sm:space-y-4">
        {recommendations.map((recommendation, index) => (
          <motion.div
            key={recommendation.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="card hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start space-x-3 sm:space-x-4">
              {/* Image or Icon */}
              <div className="flex-shrink-0">
                {recommendation.imageUrl ? (
                  <img
                    src={recommendation.imageUrl}
                    alt={recommendation.title}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                    {recommendation.title}
                  </h3>
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full mt-1 sm:mt-0 self-start sm:self-auto">
                    {recommendation.category}
                  </span>
                </div>
                
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                  {recommendation.description}
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                  <div className="flex items-center space-x-3 sm:space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Updated {formatDate(recommendation.lastUpdate)}</span>
                    </div>
                  </div>

                  {recommendation.accessibleVersion && (
                    <a
                      href={recommendation.accessibleVersion}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-purple-600 hover:text-purple-700 text-xs sm:text-sm font-medium touch-target"
                    >
                      <span>Learn More</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                {/* Related Items */}
                {recommendation.relatedItems && recommendation.relatedItems.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-2">Related topics:</p>
                    <div className="flex flex-wrap gap-1">
                      {recommendation.relatedItems.slice(0, 3).map((item: any, idx: number) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                        >
                          {item.Title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Refresh Button */}
      <div className="text-center">
        <button
          onClick={fetchRecommendations}
          className="btn-secondary"
        >
          Refresh Recommendations
        </button>
      </div>
    </div>
  );
} 