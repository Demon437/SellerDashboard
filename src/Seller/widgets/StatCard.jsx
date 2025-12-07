import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, icon: Icon, trend, trendValue, color = 'indigo' }) {
  const colorClasses = {
    indigo: { bg: 'bg-indigo-50', icon: 'text-indigo-600', border: 'border-indigo-100' },
    emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', border: 'border-emerald-100' },
    violet: { bg: 'bg-violet-50', icon: 'text-violet-600', border: 'border-violet-100' },
    amber: { bg: 'bg-amber-50', icon: 'text-amber-600', border: 'border-amber-100' },
    rose: { bg: 'bg-rose-50', icon: 'text-rose-600', border: 'border-rose-100' },
  };

  const colorConfig = colorClasses[color] || colorClasses.indigo;

  return (
    <div className={`bg-white rounded-xl p-5 border ${colorConfig.border} hover:shadow-lg hover:shadow-gray-100 transition-all duration-300`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mt-1">{value}</h3>
          
          {trend && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${trend === 'up' ? 'text-emerald-600' : 'text-rose-500'}`}>
              {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span className="font-semibold">{trendValue}</span>
              <span className="text-gray-400">vs last month</span>
            </div>
          )}
        </div>
        
        <div className={`w-12 h-12 rounded-xl ${colorConfig.bg} flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${colorConfig.icon}`} />
        </div>
      </div>
    </div>
  );
}