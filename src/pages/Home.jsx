import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import ProductShowcase from '@/components/home/ProductShowcase';
import CategoryGrid from '@/components/home/CategoryGrid';
import MediaShowcase from '@/components/home/MediaShowcase';
import WhyJoinSection from '@/components/home/WhyJoinSection';
import TrustBadges from '@/components/home/TrustBadges';
import QualitySection from '@/components/home/QualitySection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';
// import ProfileForm from '../components/profile/ProfileForm';

export default function Home() {
  return (
    <div>
      {/* </ProfileForm> */}
      <HeroSection />
      <ProductShowcase />
      <CategoryGrid />
      <MediaShowcase />
      <WhyJoinSection />
      <TrustBadges />
      <QualitySection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}