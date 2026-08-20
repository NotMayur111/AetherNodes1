import React from 'react';
import { Cpu, MemoryStick, HardDrive, ShieldCheck, Activity, Zap, Settings, Gamepad } from 'lucide-react';

const FEATURES = [
  { icon: Cpu, title: 'High Performance CPU', desc: 'Powerful CPU resources designed for smooth Minecraft gameplay.' },
  { icon: MemoryStick, title: 'DDR4 RAM', desc: 'Reliable memory for survival worlds, SMPs, plugins and modpacks.' },
  { icon: HardDrive, title: 'Ultra Fast NVMe SSD', desc: 'Fast storage for quicker world loading and server operations.' },
  { icon: ShieldCheck, title: 'DDoS Protection', desc: 'Protection designed to help keep Minecraft servers available.' },
  { icon: Activity, title: '99.9% Uptime', desc: 'Reliable infrastructure focused on server availability.' },
  { icon: Zap, title: 'Low Latency', desc: 'Optimized network experience for smooth gameplay.' },
  { icon: Settings, title: 'Easy Server Management', desc: 'Simple and beginner-friendly server management experience.' },
  { icon: Gamepad, title: 'Minecraft Optimized', desc: 'Infrastructure designed specifically for Minecraft workloads.' },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Everything You Need for Your Minecraft Server</h2>
          <p className="text-muted-foreground">Premium features included with every AetherNodes plan.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="group p-6 rounded-2xl border border-border bg-card/40 hover:border-emerald-500/30 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                <f.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-heading font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}