import React from 'react';
import Hero from '@/components/home/Hero';
import TrustBar from '@/components/home/TrustBar';
import PlansSection from '@/components/home/PlansSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import PanelFeatures from '@/components/home/PanelFeatures';
import WhyAetherNodes from '@/components/home/WhyAetherNodes';
import HowItWorks from '@/components/home/HowItWorks';
import FAQSection from '@/components/home/FAQSection';
import SupportCTA from '@/components/home/SupportCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <PlansSection />
      <FeaturesSection />
      <PanelFeatures />
      <WhyAetherNodes />
      <HowItWorks />
      <FAQSection />
      <SupportCTA />
    </>
  );
}