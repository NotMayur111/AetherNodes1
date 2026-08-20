import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { getPlanBySlug, DISCORD_URL, UPI_ID, QR_IMAGE_URL } from '@/lib/config';
import { Image } from '@/components/ui/image';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { MessageCircle, ChevronLeft, HelpCircle, ZoomIn, Wallet } from 'lucide-react';

export default function Checkout() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const plan = getPlanBySlug(slug);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoadingAuth) return;
    if (!isAuthenticated) {
      navigate(`/login?returnTo=/checkout/${slug}`);
      return;
    }
    if (!plan) {
      navigate('/plans');
      return;
    }
    const createOrder = async () => {
      try {
        const newOrder = await base44.entities.Order.create({
          order_id: `ORD-${Date.now()}`,
          plan_slug: plan.slug,
          plan_name: plan.name,
          price: plan.price,
          ram: plan.ram,
          cpu: plan.cpu,
          storage: plan.storage,
          status: 'awaiting_payment',
        });
        setOrder(newOrder);
      } catch (err) {
        console.error('Failed to create order:', err);
      } finally {
        setLoading(false);
      }
    };
    createOrder();
  }, [isLoadingAuth, isAuthenticated, slug]);

  if (isLoadingAuth) return null;
  if (!isAuthenticated) return null;
  if (!plan) return null;
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  const steps = [
    'Pay using the QR code or Pay button below',
    'Screenshot your payment confirmation',
    'Create a ticket on our Discord',
    'Send: Screenshot + Minecraft Username + Product',
    'Verify — delivery is instant!',
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <Link to="/plans" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ChevronLeft className="w-4 h-4" /> Back to Plans
        </Link>

        <h1 className="text-3xl font-heading font-bold mb-2">Complete Your Payment</h1>
        <p className="text-muted-foreground mb-8">You're ordering the {plan.name}.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Order Summary */}
          <div className="rounded-2xl border border-border bg-card/40 p-6">
            <h2 className="font-heading font-semibold text-lg mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm">Order ID</span>
                <span className="font-mono text-sm">{order?.order_id || '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm">Plan Name</span>
                <span className="font-semibold">{plan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm">RAM</span>
                <span>{plan.ram}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm">CPU</span>
                <span>{plan.cpu}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground text-sm">NVMe Storage</span>
                <span>{plan.storage}</span>
              </div>
            </div>
            <div className="pt-4 border-t border-border flex justify-between items-center">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-heading font-bold">₹{plan.price}<span className="text-sm font-normal text-muted-foreground">/month</span></span>
            </div>
          </div>

          {/* Payment QR */}
          <div className="rounded-2xl border border-border bg-card/40 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-semibold text-lg">Scan to Pay</h2>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-medium">UPI Payment</span>
            </div>
            <div className="flex flex-col items-center">
              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative w-full max-w-[280px] aspect-square rounded-xl border border-border bg-white p-3 cursor-pointer group">
                    <Image src={QR_IMAGE_URL} alt="UPI Payment QR Code" fittingType="fit" className="w-full h-full" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                      <ZoomIn className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-md p-4">
                  <Image src={QR_IMAGE_URL} alt="UPI Payment QR Code" fittingType="fit" className="w-full h-full" />
                </DialogContent>
              </Dialog>
              <p className="text-sm text-muted-foreground mt-3">Tap to enlarge</p>
              <a href={`intent://pay?pa=${UPI_ID}&pn=AetherNodes&am=${plan.price}&cu=INR&tn=${order?.order_id || ''}#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end`} className="mt-4 w-full max-w-[280px] flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/30 transition-all">
                <Wallet className="w-4 h-4" /> Pay Now ₹{plan.price}
              </a>
            </div>
          </div>
        </div>

        {/* Payment Instructions */}
        <div className="mt-8 rounded-2xl border border-border bg-card/40 p-6">
          <h2 className="font-heading font-semibold text-lg mb-6">How to complete:</h2>
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-sm font-semibold text-emerald-400 shrink-0">
                  {i + 1}
                </div>
                <p className="text-sm text-muted-foreground pt-1">{step}</p>
              </div>
            ))}
          </div>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/30 transition-all">
            <MessageCircle className="w-4 h-4" /> Create Discord Ticket
          </a>
        </div>

        {/* Need Help */}
        <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 text-center">
          <div className="inline-flex items-center gap-2 text-emerald-400 mb-2">
            <HelpCircle className="w-5 h-5" />
            <h3 className="font-heading font-semibold text-lg">Need Help?</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">Our support team is available through Discord.</p>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-500/20 transition-all">
            <MessageCircle className="w-4 h-4" /> Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}