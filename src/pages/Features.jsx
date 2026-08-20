import React from 'react';
import FeaturesSection from '@/components/home/FeaturesSection';
import PanelFeatures from '@/components/home/PanelFeatures';
import WhyAetherNodes from '@/components/home/WhyAetherNodes';
import HowItWorks from '@/components/home/HowItWorks';
import SupportCTA from '@/components/home/SupportCTA';

export default function Features() {
  return (
    <>
      <div className="pt-10" />
      <FeaturesSection />
      <PanelFeatures />
      <WhyAetherNodes />
      <HowItWorks />
      <SupportCTA />
    </>
  );
}