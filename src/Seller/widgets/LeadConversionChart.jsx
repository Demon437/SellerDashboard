import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', leads: 40, converted: 24 },
  { month: 'Feb', leads: 30, converted: 18 },
  { month: 'Mar', leads: 50, converted: 35 },
  { month: 'Apr', leads: 45, converted: 28 },
  { month: 'May', leads: 60, converted: 42 },
  { month: 'Jun', leads: 55, converted: 38 },
];

export default function LeadConversionChart() {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Lead Conversion</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)'
              }} 
            />
            <Bar dataKey="leads" fill="#e0e7ff" radius={[6, 6, 0, 0]} />
            <Bar dataKey="converted" fill="#6366f1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-100" />
          <span className="text-sm text-gray-500">Total Leads</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-500" />
          <span className="text-sm text-gray-500">Converted</span>
        </div>
      </div>
    </div>
  );
}