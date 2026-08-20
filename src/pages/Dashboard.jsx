import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Link } from 'react-router-dom';
import { DISCORD_URL, PANEL_URL } from '@/lib/config';
import { MessageCircle, LogOut, Package, User, ChevronRight, ExternalLink } from 'lucide-react';

const STATUS_LABELS = {
  awaiting_payment: 'Awaiting Payment',
  payment_submitted: 'Payment Submitted',
  verification_pending: 'Verification Pending',
  processing: 'Processing',
  completed: 'Completed',
};

const STATUS_COLORS = {
  awaiting_payment: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  payment_submitted: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  verification_pending: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  processing: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  completed: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await base44.entities.Order.list('-created_date', 50);
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const username = user?.full_name || user?.email?.split('@')[0] || 'User';
  const regDate = user?.created_date
    ? new Date(user.created_date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
    : '—';

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-heading font-bold mb-1">Welcome, {username}</h1>
        <p className="text-muted-foreground mb-8">Manage your orders and account.</p>

        {/* My Orders */}
        <div className="rounded-2xl border border-border bg-card/40 p-6 mb-6">
          <h2 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-400" /> My Orders
          </h2>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-6 h-6 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">You haven't placed any orders yet.</p>
              <Link to="/plans" className="inline-flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold">
                Browse Minecraft Plans <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg border border-border bg-background/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold">{order.plan_name}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[order.status] || STATUS_COLORS.awaiting_payment}`}>
                        {STATUS_LABELS[order.status] || order.status}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">{order.order_id}</div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <div className="text-xs text-muted-foreground">Price</div>
                      <div className="font-semibold">₹{order.price}/mo</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Date</div>
                      <div>{new Date(order.created_date).toLocaleDateString('en-IN')}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Account & Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card/40 p-6">
            <h2 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-emerald-400" /> Account
            </h2>
            <div className="space-y-3">
              <div>
                <div className="text-xs text-muted-foreground">Username</div>
                <div className="text-sm font-medium">{username}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="text-sm font-medium">{user?.email || '—'}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Registration Date</div>
                <div className="text-sm font-medium">{regDate}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/40 p-6">
            <h2 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-emerald-400" /> Support
            </h2>
            <p className="text-sm text-muted-foreground mb-4">Need help with your server? Join our Discord.</p>
            <div className="flex flex-col gap-3">
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold">
                <MessageCircle className="w-4 h-4" /> Open Discord Support
              </a>
              <a href={PANEL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-500/20 transition-all">
                <ExternalLink className="w-4 h-4" /> Open Game Panel
              </a>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="mt-6">
          <button onClick={() => logout()} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}