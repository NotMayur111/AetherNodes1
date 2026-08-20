import React from 'react';
import { MousePointerClick, CreditCard, MessageCircle, Server } from 'lucide-react';

const STEPS = [
  { num: '01', icon: MousePointerClick, title: 'Choose Your Plan', desc: 'Browse our plans and pick the one that fits your needs.' },
  { num: '02', icon: CreditCard, title: 'Complete Payment', desc: 'Pay easily via UPI QR code or UPI ID.' },
  { num: '03', icon: MessageCircle, title: 'Create a Discord Ticket', desc: 'Send your screenshot and Minecraft username on Discord.' },
  { num: '04', icon: Server, title: 'Get Your Minecraft Server', desc: 'We verify your payment and deploy your server instantly.' },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">How It Works</h2>
          <p className="text-muted-foreground">Get your Minecraft server running in four simple steps.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {STEPS.map((s, i) => (
            <div key={s.num} className="relative">
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-full h-px bg-gradient-to-r from-emerald-500/40 to-transparent" />
              )}
              <div className="relative flex flex-col items-center text-center">
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center mb-4">
                  <s.icon className="w-7 h-7 text-emerald-400" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">{s.num}</span>
                </div>
                <h3 className="font-heading font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}