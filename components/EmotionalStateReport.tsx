'use client';

import { useState } from 'react';
import { 
  Heart, 
  Smile, 
  Meh, 
  Frown, 
  Zap,
  Activity,
  Users,
  Briefcase,
  Coffee,
  Dumbbell,
  BookOpen,
  Music,
  Utensils,
  Brain,
  Palette,
  TreePine,
  Home,
  UserCheck
} from 'lucide-react';

// Bubble Chart Component
function BubbleChart() {
  const emotionalData = [
    { label: 'Feel calm', percentage: 42, color: '#7c3aed' }, // Dark purple
    { label: 'Slight anxiety', percentage: 30, color: '#ec4899' }, // Pink
    { label: 'Excitement', percentage: 21, color: '#fbbf24' }, // Light yellow
    { label: 'Stress', percentage: 7, color: '#f97316' }, // Orange
  ];

  // Calculate bubble sizes based on percentages
  const maxSize = 120;
  const minSize = 40;
  const maxPercentage = Math.max(...emotionalData.map(d => d.percentage));
  
  const getBubbleSize = (percentage: number) => {
    return minSize + ((percentage / maxPercentage) * (maxSize - minSize));
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">
        Your Emotional State Distribution
      </h3>
      
      {/* Bubble Chart */}
      <div className="relative h-64 flex items-center justify-center mb-6">
        {emotionalData.map((data, index) => {
          const size = getBubbleSize(data.percentage);
          const positions = [
            { left: '10%', top: '50%' },
            { left: '70%', top: '20%' },
            { left: '75%', top: '60%' },
            { left: '85%', top: '40%' }
          ];
          
          return (
            <div
              key={data.label}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-white font-bold text-sm"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: data.color,
                borderRadius: '50%',
                left: positions[index].left,
                top: positions[index].top,
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                zIndex: emotionalData.length - index
              }}
            >
              {data.percentage}%
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-4">
        {emotionalData.map((data) => (
          <div key={data.label} className="flex items-center space-x-3">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: data.color }}
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-700">{data.label}</p>
              <p className="text-xs text-slate-500">{data.percentage}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EmotionalStateReport() {
  return (
    <div className="space-y-6 p-4 relative z-10">
      {/* Bubble Chart Visualization */}
      <BubbleChart />
    </div>
  );
}
