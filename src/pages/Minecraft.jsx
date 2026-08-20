import React from 'react';
import Hero from '@/components/home/Hero';
import TrustBar from '@/components/home/TrustBar';
import PlansSection from '@/components/home/PlansSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import PanelFeatures from '@/components/home/PanelFeatures';
import FAQSection from '@/components/home/FAQSection';
import SupportCTA from '@/components/home/SupportCTA';

export default function Minecraft() {
  return (
    <>
      <Hero />
      <TrustBar />
      <PlansSection />
      <FeaturesSection />
      <PanelFeatures />
      <FAQSection />
      <SupportCTA />
    </>
  );
}