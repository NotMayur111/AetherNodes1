import React from 'react';
import { Wallet, Gauge, Gamepad, ShieldCheck, ShoppingCart, MessageCircle } from 'lucide-react';

const REASONS = [
  { icon: Wallet, title: 'Budget Friendly', desc: 'Minecraft hosting starting from only ₹29/month.' },
  { icon: Gauge, title: 'Performance Focused', desc: 'Powerful CPU resources and fast NVMe storage.' },
  { icon: Gamepad, title: 'Minecraft First', desc: 'We focus exclusively on Minecraft hosting.' },
  { icon: ShieldCheck, title: 'DDoS Protected', desc: 'Infrastructure designed with network protection in mind.' },
  { icon: ShoppingCart, title: 'Easy Ordering', desc: 'Select a plan, complete payment and contact support.' },
  { icon: MessageCircle, title: 'Discord Support', desc: 'Fast and direct community support through Discord.' },
];

export default function WhyAetherNodes() {
  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Why Choose AetherNodes?</h2>
          <p className="text-muted-foreground">Premium performance at budget-friendly prices.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((r) => (
            <div key={r.title} className="group p-6 rounded-2xl border border-border bg-card/40 hover:border-emerald-500/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                  <r.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">{r.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}