import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Globe, Check, HelpCircle } from 'lucide-react';

const PORTAL_URL = 'https://app.snbdhost.com/domain-transfer';

const transferPricing: Record<string, { price: string; bdt: number }> = {
  '.com': { price: '৳1,533', bdt: 1533 },
  '.net': { price: '৳1,750', bdt: 1750 },
  '.org': { price: '৳1,800', bdt: 1800 },
  '.info': { price: '৳1,900', bdt: 1900 },
  '.io': { price: '৳4,500', bdt: 4500 },
  '.xyz': { price: '৳1,200', bdt: 1200 },
};

function extractTLD(domain: string): string {
  const d = domain.trim().toLowerCase();
  const dot = d.lastIndexOf('.');
  if (dot === -1) return '';
  return d.slice(dot);
}

function getPriceDisplay(domain: string): { price: string; note: string } | null {
  const tld = extractTLD(domain);
  if (!tld) return null;
  const entry = transferPricing[tld];
  if (entry) return { price: `${entry.price}/yr`, note: '' };
  return { price: 'Price varies', note: 'Final price shown at checkout' };
}

export default function DomainTransfer() {
  const [domain, setDomain] = useState('');

  const priceInfo = domain ? getPriceDisplay(domain) : null;

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const d = domain.trim();
    if (!d) return;
    window.open(`${PORTAL_URL}?domain=${encodeURIComponent(d)}`, '_self');
  };

  const steps = [
    { num: '1', title: 'Unlock your domain', desc: 'Log in to your current registrar and unlock the domain for transfer.' },
    { num: '2', title: 'Get your EPP / Auth code', desc: 'Request the authorization code (also called EPP code or transfer key) from your current registrar.' },
    { num: '3', title: 'Start the transfer', desc: 'Enter your domain below and you\'ll be taken to our portal to complete the transfer with your auth code.' },
    { num: '4', title: 'Confirm & done', desc: 'Approve the transfer email, and your domain moves to SNBD Host — usually within 5–7 days.' },
  ];

  return (
    <div className="bg-[var(--color-bg-dark)] min-h-screen pt-20 overflow-hidden relative">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--color-brand-red)] opacity-[0.04] blur-[150px] rounded-full" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        {/* Hero */}
        <div className="max-w-3xl mx-auto text-center pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] mb-8">
              <Shield className="w-4 h-4 text-[var(--color-brand-red)]" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70">Domain Transfer</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-tight mb-6">
              Transfer your domain to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-red)] to-[#FF4D4D]">SNBD Host</span>
            </h1>
            <p className="text-lg text-white/50 max-w-xl mx-auto leading-relaxed">
              Move your domain to SNBD Host with zero downtime. Your transfer includes a free 1-year extension.
            </p>
          </motion.div>
        </div>

        {/* Transfer Form */}
        <motion.div
          className="max-w-2xl mx-auto mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-brand-red)] to-orange-500 rounded-2xl opacity-10 blur" />
            <div className="relative bg-[#0A0A0A] border border-white/10 rounded-2xl p-8">
              <form onSubmit={handleTransfer} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-white/70 mb-2">Domain name</label>
                  <div className="flex items-center bg-[#141414] border border-white/10 rounded-xl p-2 focus-within:border-[var(--color-brand-red)]/50 transition-colors">
                    <div className="pl-3 pr-3 text-white/30"><Globe className="w-5 h-5" /></div>
                    <input
                      type="text"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      placeholder="example.com"
                      className="flex-1 bg-transparent text-white text-base font-medium placeholder:text-white/20 focus:outline-none h-12 w-full"
                    />
                  </div>
                </div>

                {/* Price display */}
                {priceInfo && (
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <div>
                      <span className="text-sm text-white/50">Transfer price</span>
                      {priceInfo.note && (
                        <span className="ml-2 text-xs text-white/30">({priceInfo.note})</span>
                      )}
                    </div>
                    <span className="text-xl font-black text-[var(--color-brand-highlight)]">{priceInfo.price}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!domain.trim()}
                  className="w-full bg-[var(--color-brand-red)] hover:bg-[#a00000] disabled:opacity-40 disabled:cursor-not-allowed text-white py-4 rounded-xl font-black text-sm tracking-widest transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-3 uppercase"
                >
                  Continue to Transfer
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-xs text-white/30">
                  You'll be taken to <span className="text-white/50">app.snbdhost.com</span> to enter your EPP / authorization code and complete the transfer.
                </p>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Transfer pricing table */}
        <div className="max-w-3xl mx-auto mb-24">
          <h2 className="text-2xl font-black text-white tracking-tight mb-8 text-center">Transfer Pricing</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {Object.entries(transferPricing).map(([tld, { price }]) => (
              <div
                key={tld}
                className="flex items-center justify-between p-4 rounded-xl bg-[#0F0F0F] border border-white/5 hover:border-white/10 transition-colors"
              >
                <span className="font-black text-white text-lg">{tld}</span>
                <div className="text-right">
                  <span className="text-[var(--color-brand-highlight)] font-bold">{price}</span>
                  <span className="text-xs text-white/30 ml-1">/yr</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-white/30 mt-4">
            Prices shown for domain transfer with 1-year extension. Final invoice may include applicable taxes.
            For TLDs not listed, the price is shown at checkout.
          </p>
        </div>

        {/* How it works */}
        <div className="max-w-3xl mx-auto mb-32">
          <h2 className="text-2xl font-black text-white tracking-tight mb-10 text-center">How Domain Transfer Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 rounded-2xl bg-[var(--color-bg-surface)] border border-white/5 hover:border-[var(--color-brand-red)]/20 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-brand-red)]/10 border border-[var(--color-brand-red)]/20 flex items-center justify-center text-[var(--color-brand-red)] font-black text-sm flex-shrink-0">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* What's included */}
        <div className="max-w-3xl mx-auto mb-32">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Free WHOIS Privacy', desc: 'Your personal information stays protected after the transfer.' },
              { icon: Check, title: '+1 Year Extension', desc: 'Every transfer adds one year to your domain registration.' },
              { icon: HelpCircle, title: 'Transfer Support', desc: 'Need help? Our team will walk you through the process.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-[var(--color-bg-surface)] border border-white/5"
              >
                <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-[var(--color-brand-red)]" />
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
