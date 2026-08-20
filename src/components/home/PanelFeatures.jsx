import React from 'react';
import { Settings, RefreshCw, Download, Package, Boxes, Globe, Power, Terminal, Folder, Archive } from 'lucide-react';

const FEATURES = [
  { icon: Settings, title: 'Minecraft Configuration' },
  { icon: RefreshCw, title: 'Version Changer' },
  { icon: Download, title: 'Plugin Installer' },
  { icon: Package, title: 'Mod Installer' },
  { icon: Boxes, title: 'Modpack Installer' },
  { icon: Globe, title: 'World Manager' },
  { icon: Power, title: 'Server Start/Stop' },
  { icon: Terminal, title: 'Console' },
  { icon: Folder, title: 'File Manager' },
  { icon: Archive, title: 'Backups' },
];

export default function PanelFeatures() {
  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Powerful Minecraft Control Panel</h2>
          <p className="text-muted-foreground">Panel features available with your AetherNodes server.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex flex-col items-center text-center p-5 rounded-xl border border-border bg-card/40 hover:border-emerald-500/30 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-3">
                <f.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <span className="text-sm font-medium">{f.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}