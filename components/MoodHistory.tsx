'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Activity, Edit, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const moodColors = {
  excellent: 'bg-purple-800',
  good: 'bg-purple-700',
  okay: 'bg-purple-600',
  bad: 'bg-purple-500',
  terrible: 'bg-purple-400',
};

const moodLabels = {
  excellent: 'Excellent',
  good: 'Good',
  okay: 'Okay',
  bad: 'Bad',
  terrible: 'Terrible',
};

export default function MoodHistory() {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEntry, setSelectedEntry] = useState<any>(null);

  // Fetch mood entries from MongoDB
  const fetchEntries = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/mood?user_id=user-123&limit=50');
      const data = await response.json();
      
      if (data.success) {
        setEntries(data.entries || []);
      } else {
        setError('Failed to fetch entries');
      }
    } catch (error) {
      console.error('Error fetching entries:', error);
      setError('Failed to load mood history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      // TODO: Implement delete API endpoint
      setEntries(prev => prev.filter(entry => entry.id !== id));
    } catch (error) {
      console.error('Error deleting entry:', error);
    }
  };

  const handleEdit = (entry: any) => {
    setSelectedEntry(entry);
  };

  const handleRefresh = () => {
    fetchEntries();
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Mood History</h2>
          <p className="text-gray-600">Review your past mood entries and track your progress</p>
        </div>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-purple-600 animate-pulse" />
          </div>
          <p className="text-gray-600">Loading your mood history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Mood History</h2>
          <p className="text-gray-600">Review your past mood entries and track your progress</p>
        </div>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Error loading entries</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={handleRefresh}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Mood History</h2>
        <p className="text-gray-600">Review your past mood entries and track your progress</p>
      </div>

      <div className="space-y-4">
        {entries.map((entry, index) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 ${moodColors[entry.mood_level as keyof typeof moodColors] || 'bg-purple-600'} rounded-full flex items-center justify-center text-white font-semibold`}>
                  {moodLabels[entry.mood_level as keyof typeof moodLabels]?.charAt(0) || 'M'}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {moodLabels[entry.mood_level as keyof typeof moodLabels] || 'Mood Entry'}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {format(new Date(entry.created_at), 'MMM dd, yyyy')}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {format(new Date(entry.created_at), 'HH:mm')}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleEdit(entry)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Energy Level</p>
                <p className="text-lg font-semibold text-gray-900">{entry.energy_level}/10</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Sleep Hours</p>
                <p className="text-lg font-semibold text-gray-900">{entry.sleep_hours}h</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Stress Level</p>
                <p className="text-lg font-semibold text-gray-900">{entry.stress_level}/10</p>
              </div>
            </div>

            {entry.activities && entry.activities.length > 0 && (
              <div className="mt-4">
                <div className="flex items-center mb-2">
                  <Activity className="w-4 h-4 text-gray-600 mr-2" />
                  <span className="text-sm font-medium text-gray-700">Activities</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {entry.activities.map((activity: string) => (
                    <span
                      key={activity}
                      className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full"
                    >
                      {activity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {entry.notes && entry.notes.trim() !== '' && !entry.notes.toLowerCase().includes('test') && (
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">{entry.notes}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {entries.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No entries yet</h3>
          <p className="text-gray-600">Start tracking your mood to see your history here</p>
        </div>
      )}
    </div>
  );
} 