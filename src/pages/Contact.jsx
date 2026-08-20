import React, { useState } from 'react';
import { Mail, MessageCircle, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Demo mode: no external email sent. In production this would create a
    // contact record / notify support staff via a backend function.
    setTimeout(() => { setSent(true); setLoading(false); }, 800);
  };

  return (
    <div className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Contact</span>
          <h1 className="font-heading font-700 text-3xl sm:text-4xl mt-3">Get in Touch</h1>
          <p className="text-muted-foreground mt-3">Questions about hosting? Our team is here to help.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div className="glass border border-border rounded-2xl p-5">
              <Mail className="w-5 h-5 text-primary mb-2" />
              <h3 className="font-600 text-sm">Email</h3>
              <p className="text-sm text-muted-foreground">support@aethernodes.com</p>
            </div>
            <div className="glass border border-border rounded-2xl p-5">
              <MessageCircle className="w-5 h-5 text-accent mb-2" />
              <h3 className="font-600 text-sm">Community</h3>
              <p className="text-sm text-muted-foreground">Join our Discord</p>
            </div>
            <div className="glass border border-border rounded-2xl p-5">
              <Clock className="w-5 h-5 text-primary mb-2" />
              <h3 className="font-600 text-sm">Business Hours</h3>
              <p className="text-sm text-muted-foreground">24/7 — Always available</p>
            </div>
            <p className="text-xs text-muted-foreground px-1">Contact details shown are configurable by administrators and are placeholders for demonstration.</p>
          </div>

          <div className="lg:col-span-2">
            <div className="glass border border-border rounded-2xl p-6">
              {sent ? (
                <div className="text-center py-10">
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                  <h3 className="font-heading font-600 text-lg">Message Received</h3>
                  <p className="text-sm text-muted-foreground mt-2">Thanks for reaching out! Our team will respond shortly.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="mt-6 text-sm font-500 text-primary hover:text-accent transition-colors">Send another message</button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="block text-xs font-500 text-muted-foreground mb-1.5">Name</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary" /></div>
                    <div><label className="block text-xs font-500 text-muted-foreground mb-1.5">Email</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary" /></div>
                  </div>
                  <div><label className="block text-xs font-500 text-muted-foreground mb-1.5">Subject</label><input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary" /></div>
                  <div><label className="block text-xs font-500 text-muted-foreground mb-1.5">Message</label><textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary resize-none" /></div>
                  <button type="submit" disabled={loading} className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white px-6 py-2.5 text-sm font-600 rounded-lg hover:glow-primary transition-all disabled:opacity-60">
                    {loading ? 'Sending…' : <>Send Message <Send className="w-4 h-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}