import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { DISCORD_URL } from '@/lib/config';

export default function SupportCTA() {
  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 p-8 md:p-12 text-center">
          <div className="absolute inset-0 bg-grid-emerald opacity-30" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Need Help?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Our support team is ready to help you with your Minecraft server. Join our Discord for fast assistance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/30 transition-all w-full sm:w-auto justify-center">
                <MessageCircle className="w-4 h-4" /> Join AetherNodes Discord
              </a>
              <Link to="/plans" className="group flex items-center gap-2 border border-border bg-card/50 text-foreground px-6 py-3 text-sm font-semibold rounded-lg hover:border-emerald-500/50 transition-all w-full sm:w-auto justify-center">
                View Minecraft Plans <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}