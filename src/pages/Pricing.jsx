import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, Star } from 'lucide-react';
import { base44 } from '@/api/base44Client';

// Competitor data is admin-configurable. In production this would come from a
// SiteSetting/competitor entity; shown here as configurable placeholder data.
const competitors = [
  { name: 'AETHERNODES', price: 49, ram: '2 GB', cpu: '1 vCPU', storage: '20 GB', backups: '1', ddos: true, support: '24/7', deploy: 'Instant', us: true },
  { name: 'Competitor A', price: 72, ram: '2 GB', cpu: '1 vCPU', storage: '20 GB', backups: '0', ddos: true, support: 'Business hrs', deploy: 'Manual' },
  { name: 'Competitor B', price: 96, ram: '2 GB', cpu: '1 vCPU', storage: '25 GB', backups: '1', ddos: true, support: '24/7', deploy: 'Instant' },
  { name: 'Competitor C', price: 120, ram: '2 GB', cpu: '1 vCPU', storage: '30 GB', backups: '2', ddos: true, support: 'Email', deploy: 'Manual' },
];

const rows = [
  { key: 'price', label: 'Starting Price (mo)', render: (c) => `₹${c.price}` },
  { key: 'ram', label: 'RAM' },
  { key: 'cpu', label: 'CPU' },
  { key: 'storage', label: 'Storage' },
  { key: 'backups', label: 'Backups' },
  { key: 'ddos', label: 'DDoS Protection', render: (c) => c.ddos ? <Check className="w-4 h-4 text-emerald-500 inline" /> : <X className="w-4 h-4 text-red-500 inline" /> },
  { key: 'support', label: 'Support' },
  { key: 'deploy', label: 'Deployment' },
];

export default function Pricing() {
  const [plans, setPlans] = useState([]);
  useEffect(() => {
    base44.entities.Plan.list().then((r) => setPlans((r || []).filter((p) => p.active).sort((a, b) => a.display_order - b.display_order))).catch(() => {});
  }, []);

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Pricing</span>
          <h1 className="font-heading font-700 text-3xl sm:text-4xl mt-3">Compare & Save</h1>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">See how AETHERNODES compares on price and features.</p>
        </div>

        {/* Comparison table — horizontally scrollable on mobile */}
        <div className="overflow-x-auto -mx-4 px-4 pb-2">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className="text-left p-4 text-sm font-500 text-muted-foreground">Feature</th>
                {competitors.map((c) => (
                  <th key={c.name} className={`p-4 text-center ${c.us ? 'bg-primary/10 border-x border-primary/30 rounded-t-xl' : ''}`}>
                    {c.us && <div className="inline-flex items-center gap-1 text-[10px] font-600 text-primary mb-1"><Star className="w-3 h-3" /> BEST VALUE</div>}
                    <div className={`font-heading font-700 ${c.us ? 'text-primary' : ''}`}>{c.name}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.key} className={i % 2 ? 'bg-card/20' : ''}>
                  <td className="p-4 text-sm text-muted-foreground">{r.label}</td>
                  {competitors.map((c) => (
                    <td key={c.name} className={`p-4 text-center text-sm ${c.us ? 'bg-primary/5 border-x border-primary/20' : ''}`}>{r.render ? r.render(c) : c[r.key]}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-4" />
                {competitors.map((c) => (
                  <td key={c.name} className={`p-4 text-center ${c.us ? 'bg-primary/10 border-x border-primary/30 rounded-b-xl' : ''}`}>
                    {c.us ? <Link to="/minecraft" className="inline-block bg-gradient-to-r from-primary to-accent text-white text-xs font-600 px-4 py-2 rounded-lg">Choose</Link> : <span className="text-xs text-muted-foreground">—</span>}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Our plans */}
        <h2 className="font-heading font-700 text-2xl text-center mt-16 mb-8">Our Plans</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((p) => (
            <div key={p.id} className={`glass border rounded-2xl p-6 ${p.popular ? 'border-primary' : 'border-border'}`}>
              <h3 className="font-heading font-700">{p.name}</h3>
              <div className="mt-2 mb-4"><span className="font-heading font-700 text-2xl">₹{p.monthly_price}</span><span className="text-sm text-muted-foreground">/mo</span></div>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" />{p.ram} RAM</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" />{p.cpu}</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" />{p.storage}</li>
              </ul>
              <Link to="/minecraft" className="mt-5 block text-center text-sm font-600 py-2.5 rounded-lg border border-border hover:border-primary/50 transition-colors">View</Link>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">Competitor names and prices are configurable by administrators. Figures are illustrative comparisons, not verified claims.</p>
      </div>
    </div>
  );
}