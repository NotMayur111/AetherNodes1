import React, { useState, useEffect } from 'react';
import { MapPin, Activity, Zap } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { PingService } from '@/lib/pingService';

const statusColor = { online: 'bg-emerald-500', maintenance: 'bg-yellow-500', offline: 'bg-red-500' };
const statusLabel = { online: 'ONLINE', maintenance: 'MAINTENANCE', offline: 'OFFLINE' };

export default function Locations() {
  const [locations, setLocations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [pingResult, setPingResult] = useState(null);
  const [pinging, setPinging] = useState(false);

  useEffect(() => {
    base44.entities.Location.list().then((r) => setLocations((r || []).sort((a, b) => a.display_order - b.display_order))).catch(() => {});
  }, []);

  const runPing = async (slug) => {
    setSelected(slug);
    setPinging(true);
    setPingResult(null);
    const res = await PingService.estimateLatency(slug, locations);
    setPingResult(res);
    setPinging(false);
  };

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Global Network</span>
          <h1 className="font-heading font-700 text-3xl sm:text-4xl mt-3">Server Locations</h1>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Choose a location close to your players for the lowest latency.</p>
        </div>

        {/* World map (original CSS/SVG representation) */}
        <div className="relative glass border border-border rounded-2xl p-6 mb-10 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative aspect-[2/1] max-w-3xl mx-auto">
            <svg viewBox="0 0 100 50" className="absolute inset-0 w-full h-full opacity-20">
              <path d="M10,20 Q20,10 30,18 T50,15 T70,20 T90,18" stroke="currentColor" fill="none" strokeWidth="0.3" />
              <path d="M15,35 Q30,28 45,33 T70,30 T90,35" stroke="currentColor" fill="none" strokeWidth="0.3" />
            </svg>
            {locations.map((l) => (
              <button key={l.id} onClick={() => runPing(l.slug)} style={{ left: `${l.x}%`, top: `${l.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2 group">
                <span className={`block w-3 h-3 rounded-full ${statusColor[l.status]} animate-pulse-node`} />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] font-mono text-muted-foreground group-hover:text-primary transition-colors">{l.city}</span>
              </button>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-4">Click a node to check estimated ping.</p>
        </div>

        {/* Location cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {locations.map((l) => (
            <div key={l.id} className="glass border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="flex items-center gap-1.5 text-xs font-mono"><span className={`w-2 h-2 rounded-full ${statusColor[l.status]}`} />{statusLabel[l.status]}</span>
              </div>
              <h3 className="font-heading font-600 text-lg">{l.country}</h3>
              <p className="text-sm text-muted-foreground">{l.city}</p>
              <div className="mt-3 flex items-center gap-2 font-mono text-xs text-muted-foreground"><Activity className="w-3.5 h-3.5" /> ~{l.latency_ms}ms</div>
              <button onClick={() => runPing(l.slug)} className="mt-4 w-full flex items-center justify-center gap-1.5 border border-border hover:border-primary/50 text-sm font-500 py-2 rounded-lg transition-colors"><Zap className="w-3.5 h-3.5" /> Check Ping</button>
            </div>
          ))}
        </div>

        {/* Ping result */}
        {selected && (
          <div className="glass border border-primary/30 rounded-2xl p-6 max-w-md mx-auto text-center">
            <h3 className="font-heading font-600 text-lg mb-2">Ping Result</h3>
            {pinging ? (
              <p className="text-muted-foreground">Measuring…</p>
            ) : pingResult ? (
              <div>
                <div className="font-heading font-700 text-4xl gradient-text">{pingResult.latency}ms</div>
                <p className="text-sm text-muted-foreground mt-2">to {locations.find((l) => l.slug === selected)?.city}</p>
                <p className="text-xs text-yellow-500/80 mt-1">Status: {statusLabel[pingResult.status]}</p>
                <p className="text-[11px] text-muted-foreground mt-3">⚠ Estimated latency (demo). Connect a real monitoring API for live measurements.</p>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}