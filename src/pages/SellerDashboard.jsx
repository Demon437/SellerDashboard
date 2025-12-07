import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import SellerHeader from '@/Seller/header/Header';
import SellerSidebar from '@/Seller/sidebar/Sidebar';
import DashboardSection from '@/Seller/sections/DashboardSection';
import ProfileSection from '@/Seller/sections/ProfileSection';
import LeadManagerSection from '@/Seller/sections/LeadManagerSection';
import GetLeadsSection from '@/Seller/sections/GetLeadsSection';
import ViewLeadsSection from '@/Seller/sections/ViewLeadsSection';
import LeadTimeSection from '@/Seller/sections/LeadTimeSection';
import CatalogSection from '@/Seller/sections/CatalogSection';
import AlertsSection from '@/Seller/sections/AlertsSection';
import ReviewsSection from '@/Seller/sections/ReviewsSection';
import SettingsSection from '@/Seller/sections/SettingsSection';
import HelpSection from '@/Seller/sections/HelpSection';
import StatsSection from '@/Seller/sections/StatsSection';
import BidsSection from '@/Seller/sections/BidsSection';

export default function SellerDashboard() {
  const { section } = useParams();
  const navigate = useNavigate();
  const activeSection = section || 'dashboard';
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const [leads, setLeads] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [bids, setBids] = useState([]);
  const [products, setProducts] = useState([]);

  const handleSectionChange = (newSection) => {
    navigate(`/sellerdashboard/${newSection}`);
    setIsSidebarOpen(false);
  };

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: unreadAlerts = 0 } = useQuery({
    queryKey: ['unreadAlerts'],
    queryFn: () => base44.entities.Alert.list({ unread: true }),
  });

  // Default stats object
  const defaultStats = {
    totalLeads: 0,
    activeBids: 0,
    totalProducts: 0,
    messages: 0,
  };

  const renderSection = () => {
    try {
      switch (activeSection) {
        case 'dashboard':
          return <DashboardSection stats={defaultStats} />;
        case 'profile':
          return <ProfileSection profile={{}} setProfile={() => { }} userId={user?.id} />;
        case 'lead-manager':
          return <LeadManagerSection leads={leads} setLeads={setLeads} />;
        case 'get-leads':
          return <GetLeadsSection leads={leads} />;
        case 'view-leads':
          return <ViewLeadsSection leads={leads} />;
        case 'lead-time':
          return <LeadTimeSection leads={leads} />;
        case 'catalog':
          return <CatalogSection products={products} setProducts={setProducts} userId={user?.id} />;
        case 'alerts':
          return <AlertsSection alerts={alerts} setAlerts={setAlerts} />;
        case 'reviews':
          return <ReviewsSection reviews={reviews} setReviews={setReviews} />;
        case 'settings':
          return <SettingsSection />;
        case 'help':
          return <HelpSection />;
        case 'stats':
          return <StatsSection stats={defaultStats} />;
        case 'bids':
          return <BidsSection bids={bids} setBids={setBids} />;
        default:
          return <DashboardSection stats={defaultStats} />;
      }
    } catch (error) {
      console.error('Error rendering section:', error);
      return (
        <div className="text-center py-12">
          <p className="text-red-500">Error loading section. Please try again.</p>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <SellerHeader
        setIsSidebarOpen={setIsSidebarOpen}
        unreadAlerts={Array.isArray(unreadAlerts) ? unreadAlerts.length : 0}
      />

      <div className="flex">
        {/* Sidebar */}
        <SellerSidebar
          activeSection={activeSection}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-4 lg:p-8 pt-20">
          <div className="max-w-7xl mx-auto">
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  );
}