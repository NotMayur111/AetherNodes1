import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, Shovel, Box, Anvil, Gem, Flame, Shield, Crown, Infinity as InfinityIcon } from 'lucide-react';
import { PLANS } from '@/lib/config';

const ICON_MAP = { Shovel, Box, Anvil, Gem, Flame, Shield, Crown, Infinity: InfinityIcon };

export default function PlansSection({ showHeader = true }) {
  const navigate = useNavigate();

  const handleOrder = (slug) => {
    navigate(`/checkout/${slug}`);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {showHeader && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Minecraft Hosting Plans</h2>
            <p className="text-muted-foreground mb-4">Choose the perfect server plan for your Minecraft world.</p>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Monthly Billing
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLANS.map((plan) => {
            const Icon = ICON_MAP[plan.icon] || Box;
            return (
              <div
                key={plan.slug}
                className={`relative group rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular
                    ? 'border-emerald-500/50 bg-emerald-500/5 shadow-lg shadow-emerald-500/10'
                    : 'border-border bg-card/40 hover:border-emerald-500/30'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-xs font-semibold">
                    POPULAR
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${plan.popular ? 'bg-emerald-500/20' : 'bg-card'}`}>
                    <Icon className={`w-5 h-5 ${plan.popular ? 'text-emerald-400' : 'text-muted-foreground'}`} />
                  </div>
                  <h3 className="font-heading font-semibold text-lg">{plan.name}</h3>
                </div>

                <div className="mb-4">
                  <span className="text-3xl font-heading font-bold">₹{plan.price}</span>
                  <span className="text-sm text-muted-foreground">/month</span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                  <div className="p-2 rounded-lg bg-background/50">
                    <div className="text-xs text-muted-foreground">RAM</div>
                    <div className="text-sm font-semibold">{plan.ram}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-background/50">
                    <div className="text-xs text-muted-foreground">CPU</div>
                    <div className="text-sm font-semibold">{plan.cpu}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-background/50">
                    <div className="text-xs text-muted-foreground">NVMe</div>
                    <div className="text-sm font-semibold">{plan.storage}</div>
                  </div>
                </div>

                <ul className="space-y-2 mb-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleOrder(plan.slug)}
                  className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-emerald-500/30'
                      : 'border border-border text-foreground hover:border-emerald-500/50 hover:bg-emerald-500/5'
                  }`}
                >
                  Order Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}