import React from 'react';
import { Users, Gavel, Package, MessageSquare } from 'lucide-react';
import StatCard from '../widgets/StatCard';
import RevenueChart from '../widgets/RevenueChart';
import LeadConversionChart from '../widgets/LeadConversionChart';

export default function DashboardSection({ stats }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's your business overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Leads" 
          value={stats.totalLeads} 
          icon={Users} 
          trend="up" 
          trendValue="+12%" 
          color="indigo" 
        />
        <StatCard 
          title="Active Bids" 
          value={stats.activeBids} 
          icon={Gavel} 
          trend="up" 
          trendValue="+8%" 
          color="violet" 
        />
        <StatCard 
          title="Total Products" 
          value={stats.totalProducts} 
          icon={Package} 
          trend="up" 
          trendValue="+5%" 
          color="emerald" 
        />
        <StatCard 
          title="Messages" 
          value={stats.messages} 
          icon={MessageSquare} 
          color="amber" 
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <LeadConversionChart />
      </div>
    </div>
  );
}