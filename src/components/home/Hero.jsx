import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MessageCircle, Cpu, MemoryStick, HardDrive, ShieldCheck, Activity, Zap } from 'lucide-react';
import { DISCORD_URL, LOGO_URL } from '@/lib/config';
import { Image } from '@/components/ui/image';

const TRUST = [
  { icon: Cpu, label: 'High Performance CPU' },
  { icon: MemoryStick, label: 'DDR4 RAM' },
  { icon: HardDrive, label: 'Ultra Fast NVMe SSD' },
  { icon: ShieldCheck, label: 'DDoS Protected' },
  { icon: Activity, label: '99.9% Uptime' },
  { icon: Zap, label: 'Low Latency' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 px-4">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]" />

      <div className="relative max-w-5xl mx-auto text-center">
        <Image src={LOGO_URL} alt="AetherNodes" fittingType="fit" className="w-40 h-auto mx-auto mb-6 rounded-lg animate-fade-up" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400 mb-6 animate-fade-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Premium Minecraft Hosting
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold leading-tight mb-5 animate-fade-up">
          Premium Minecraft Hosting.
          <br />
          <span className="gradient-text">Built for Your Next Adventure.</span>
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-up">
          High-performance Minecraft hosting with NVMe SSD storage, powerful CPU resources, DDoS protection and budget-friendly pricing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12 animate-fade-up">
          <Link to="/plans" className="group flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/30 transition-all w-full sm:w-auto justify-center">
            View Minecraft Plans <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-border bg-card/50 text-foreground px-6 py-3 text-sm font-semibold rounded-lg hover:border-emerald-500/50 transition-all w-full sm:w-auto justify-center">
            <MessageCircle className="w-4 h-4" /> Join Discord
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-4xl mx-auto animate-fade-up">
          {TRUST.map((t) => (
            <div key={t.label} className="flex flex-col items-center gap-2 p-3 rounded-lg bg-card/30 border border-border hover:border-emerald-500/30 transition-colors">
              <t.icon className="w-5 h-5 text-emerald-400" />
              <span className="text-xs text-muted-foreground text-center leading-tight">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}