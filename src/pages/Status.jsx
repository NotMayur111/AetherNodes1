import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertTriangle, XCircle, Wrench } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const statusMeta = {
  operational: { icon: CheckCircle, color: 'text-emerald-500', label: 'Operational' },
  degraded: { icon: AlertTriangle, color: 'text-yellow-500', label: 'Degraded' },
  partial_outage: { icon: AlertTriangle, color: 'text-orange-500', label: 'Partial Outage' },
  major_outage: { icon: XCircle, color: 'text-red-500', label: 'Major Outage' },
  maintenance: { icon: Wrench, color: 'text-blue-400', label: 'Maintenance' },
};

export default function Status() {
  const [services, setServices] = useState([]);
  useEffect(() => {
    base44.entities.StatusService.list().then((r) => setServices((r || []).sort((a, b) => a.display_order - b.display_order))).catch(() => {});
  }, []);

  const allOperational = services.length > 0 && services.every((s) => s.status === 'operational');

  return (
    <div className="py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">System Status</span>
          <h1 className="font-heading font-700 text-3xl sm:text-4xl mt-3">Service Status</h1>
          <div className={`inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full border ${allOperational ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-yellow-500/30 bg-yellow-500/10'}`}>
            <span className={`w-2 h-2 rounded-full ${allOperational ? 'bg-emerald-500' : 'bg-yellow-500'} animate-pulse-node`} />
            <span className={`text-sm font-500 ${allOperational ? 'text-emerald-400' : 'text-yellow-400'}`}>{allOperational ? 'All Systems Operational' : 'Some Systems Affected'}</span>
          </div>
        </div>

        <div className="space-y-3">
          {services.map((s) => {
            const meta = statusMeta[s.status];
            const Icon = meta.icon;
            return (
              <div key={s.id} className="glass border border-border rounded-xl p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-600 text-sm">{s.name}</h3>
                  <p className="text-xs text-muted-foreground">{s.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${meta.color}`} />
                  <span className={`text-xs font-500 ${meta.color}`}>{meta.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Uptime history (demo) */}
        <h2 className="font-heading font-600 text-lg mt-12 mb-4">Uptime History (90 days)</h2>
        <div className="glass border border-border rounded-xl p-5">
          <div className="flex gap-0.5 h-16">
            {Array.from({ length: 90 }).map((_, i) => (
              <div key={i} className="flex-1 rounded-sm bg-emerald-500/70 hover:bg-emerald-400 transition-colors" title="Operational" />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-mono"><span>90 days ago</span><span>Today</span></div>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">Status and uptime data are managed by administrators. Incidents can be posted from the admin dashboard.</p>
      </div>
    </div>
  );
}