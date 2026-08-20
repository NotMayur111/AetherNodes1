import React from 'react';
import { Activity, HardDrive, Clock, ShieldCheck, Zap } from 'lucide-react';

const STATS = [
  { icon: Activity, value: '99.9%', label: 'Uptime' },
  { icon: HardDrive, value: 'NVMe', label: 'Ultra Fast Storage' },
  { icon: Clock, value: '24/7', label: 'Server Availability' },
  { icon: ShieldCheck, value: 'DDoS', label: 'Protected' },
  { icon: Zap, value: 'Low', label: 'Latency' },
];

export default function TrustBar() {
  return (
    <section className="px-4 py-12 border-y border-border bg-card/20">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-card/40 transition-colors">
            <s.icon className="w-6 h-6 text-emerald-400 mb-2" />
            <div className="text-2xl font-heading font-bold">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}