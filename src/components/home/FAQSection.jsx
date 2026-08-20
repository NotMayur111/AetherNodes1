import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MessageCircle, ChevronDown } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { DISCORD_URL } from '@/lib/config';

const FAQ_DATA = [
  { q: 'What Minecraft versions do you support?', a: 'We support all major Minecraft versions including the latest Java and Bedrock editions. You can switch versions anytime from the control panel.' },
  { q: 'How quickly will my server be deployed?', a: 'Once your payment is verified by our team on Discord, your server is deployed instantly — typically within minutes.' },
  { q: 'How do I pay?', a: 'We accept UPI payments via QR code or UPI ID. After paying, send your screenshot and details to our Discord to get verified.' },
  { q: 'Do you provide DDoS protection?', a: 'Yes, all AetherNodes servers include DDoS protection to help keep your server online and available.' },
  { q: 'Do you provide NVMe storage?', a: 'Yes, all plans include ultra-fast NVMe SSD storage for quicker world loading and server operations.' },
  { q: 'Can I upgrade my plan later?', a: 'Yes, you can upgrade your plan at any time. Just create a ticket on our Discord and our team will assist you.' },
  { q: 'How do I contact support?', a: 'Our support is available through our Discord server. Join us for fast, direct assistance with your server.' },
  { q: 'Do I need a Minecraft account to order?', a: 'You need a Minecraft account to play on your server, but you do not need one to place an order.' },
  { q: 'Is the payment monthly?', a: 'Yes, all plans are billed monthly. You pay the listed price each month.' },
  { q: 'Where do I send my payment screenshot?', a: 'After making your payment, join our Discord and create a ticket with your screenshot, Minecraft username, and the plan you ordered.' },
];

export default function FAQSection() {
  const [search, setSearch] = useState('');
  const filtered = FAQ_DATA.filter(
    (f) => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about AetherNodes Minecraft hosting.</p>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card/50 border border-border text-sm focus:outline-none focus:border-emerald-500/50"
          />
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {filtered.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="rounded-lg border border-border bg-card/40 px-4">
              <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-8">No questions found. Try a different search.</p>
        )}

        <div className="mt-8 text-center p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
          <p className="text-sm text-muted-foreground mb-3">Still have questions? Our Discord team is ready to help.</p>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition-all">
            <MessageCircle className="w-4 h-4" /> Join Discord
          </a>
        </div>
      </div>
    </section>
  );
}