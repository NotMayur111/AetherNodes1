import React from 'react';
import SupportCTA from '@/components/home/SupportCTA';
import FAQSection from '@/components/home/FAQSection';

export default function Support() {
  return (
    <>
      <div className="pt-20 px-4 pb-4 text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold mb-3">Support</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          We're here to help with your Minecraft server. Reach out through Discord for fast assistance.
        </p>
      </div>
      <SupportCTA />
      <FAQSection />
    </>
  );
}