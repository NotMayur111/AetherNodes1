import React, { useState, useEffect } from 'react';
import { Cpu, MemoryStick, HardDrive, Network, Zap, Activity } from 'lucide-react';

const specs = [
  { icon: HardDrive, label: 'Storage', value: 'NVMe', desc: 'Fast NVMe SSDs for rapid world loading' },
  { icon: MemoryStick, label: 'Memory', value: 'DDR5', desc: 'High-bandwidth memory for smooth TPS' },
  { icon: Network, label: 'Network', value: '10 Gbps', desc: 'High-capacity network uplinks' },
  { icon: Activity, label: 'Target Uptime', value: '99.9%', desc: 'Reliable availability target' },
];

function Counter({ value, suffix }) {
  const [n, setN] = useState(0);
  const num = parseFloat(value);
  useEffect(() => {
    if (isNaN(num)) { setN(value); return; }
    let cur = 0; const step = num / 30;
    const t = setInterval(() => { cur += step; if (cur >= num) { cur = num; clearInterval(t); } setN(cur); }, 30);
    return () => clearInterval(t);
  }, [value]);
  if (isNaN(num)) return <span>{value}</span>;
  return <span>{Number.isInteger(num) ? Math.round(n) : n.toFixed(1)}{suffix}</span>;
}

export default function Infrastructure() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Infrastructure</span>
          <h1 className="font-heading font-700 text-3xl sm:text-4xl mt-3">Enterprise-Grade Hardware</h1>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Built on modern hardware designed for performance and reliability.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {specs.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="glass border border-border rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="font-heading font-700 text-2xl gradient-text"><Counter value={s.value} /></div>
                <div className="font-mono text-[10px] uppercase text-muted-foreground mt-1">{s.label}</div>
                <p className="text-xs text-muted-foreground mt-2">{s.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {[
            { icon: Cpu, title: 'CPU', desc: 'Modern multi-core processors with high clock speeds for single-threaded Minecraft performance.' },
            { icon: MemoryStick, title: 'RAM', desc: 'Generous memory allocation per plan with headroom for modpacks and plugins.' },
            { icon: HardDrive, title: 'Storage', desc: 'NVMe storage for fast chunk loading and world saves.' },
            { icon: Network, title: 'Network', desc: 'Redundant uplinks and low-latency routing to global locations.' },
            { icon: Zap, title: 'Power', desc: 'Redundant power infrastructure to keep nodes online.' },
            { icon: Activity, title: 'Monitoring', desc: 'Continuous health checks and automated alerting.' },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="glass border border-border rounded-2xl p-6">
                <Icon className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-heading font-600 text-lg">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{f.desc}</p>
              </div>
            );
          })}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-8">All infrastructure values are configurable by site administrators and reflect planned specifications.</p>
      </div>
    </div>
  );
}