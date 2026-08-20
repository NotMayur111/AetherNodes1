import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ExternalLink } from 'lucide-react';
import { FOOTER_LINKS, BRAND, DISCORD_URL, PANEL_URL, LOGO_URL } from '@/lib/config';
import { Image } from '@/components/ui/image';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <Image src={LOGO_URL} alt="AetherNodes" fittingType="fit" className="w-36 h-auto rounded-lg" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-xs">{BRAND.tagline}</p>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-emerald-400 transition-colors">
              <MessageCircle className="w-4 h-4" /> Join our Discord
            </a>
            <a href={PANEL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-emerald-400 transition-colors">
              <ExternalLink className="w-4 h-4" /> Game Panel
            </a>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-heading font-semibold text-sm mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground">© {year} {BRAND.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}