import { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Shield, Zap, Check, ArrowRight, Loader2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function DomainSearch() {
    const { t } = useLanguage();
    const [isSearching, setIsSearching] = useState(false);
    const [domain, setDomain] = useState('');

    const featuredTLDs = [
        { name: '.com', price: '$9.99', popular: true },
        { name: '.net', price: '$12.99', popular: false },
        { name: '.io', price: '$39.99', popular: false },
        { name: '.xyz', price: '$1.99', popular: true },
        { name: '.ai', price: '$69.99', popular: false },
        { name: '.app', price: '$14.99', popular: false },
    ];

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!domain) return;
        setIsSearching(true);
        // Simulate API call
        setTimeout(() => setIsSearching(false), 2000);
    };

    return (
        <div className="bg-[var(--color-bg-dark)] min-h-screen pt-20 overflow-hidden relative">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--color-brand-red)] opacity-[0.05] blur-[150px] rounded-full animate-pulse-slow"></div>
                <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-[#0015ff] opacity-[0.03] blur-[100px] rounded-full"></div>
            </div>

            <div className="container relative z-10 mx-auto px-6">

                {/* Hero Section - Standardized Layout */}
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-40 pt-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-10"
                    >
                        <div className="flex">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl"
                            >
                                <div className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-brand-highlight)] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-brand-highlight)] shadow-[0_0_10px_var(--color-brand-highlight)]"></span>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70">{t('domain.hero_badge')}</span>
                            </motion.div>
                        </div>

                        <div className="space-y-6">
                            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.9] uppercase">
                                {t('domain.hero_title_1')} <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-red)] via-[#FF4D4D] to-orange-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.15)]">{t('domain.hero_title_2')}</span> <br />
                                {t('domain.hero_title_3')}
                            </h1>
                            <p className="text-lg text-white/50 mb-10 max-w-md leading-relaxed font-medium">
                                {t('domain.hero_subtitle')}
                                <span className="text-white font-black underline decoration-[var(--color-brand-red)]/40 underline-offset-4"> {t('domain.hero_subtitle_bold')}</span>
                                {t('domain.hero_subtitle_rest')}
                            </p>
                        </div>

                        {/* Standardized Search Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="relative group pr-8"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-brand-red)] to-orange-500 rounded-2xl opacity-10 group-hover:opacity-20 blur transition duration-500"></div>
                            <form onSubmit={handleSearch} className="relative flex items-center bg-[#0A0A0A] border border-white/10 rounded-2xl p-2 shadow-2xl group-focus-within:border-[var(--color-brand-red)]/50 transition-colors">
                                <div className="pl-4 pr-3 text-white/30"><Globe className="w-5 h-5" /></div>
                                <input
                                    type="text"
                                    value={domain}
                                    onChange={(e) => setDomain(e.target.value)}
                                    placeholder={t('domain.search_placeholder')}
                                    className="flex-1 bg-transparent text-white text-base font-medium placeholder:text-white/20 focus:outline-none h-12 w-full"
                                />
                                <button
                                    type="submit"
                                    disabled={isSearching}
                                    className="bg-[var(--color-brand-red)] hover:bg-[#a00000] text-white px-8 h-12 rounded-xl font-black text-xs tracking-widest transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 uppercase"
                                >
                                    {isSearching ? <Loader2 className="animate-spin w-4 h-4" /> : t('domain.search_btn')}
                                </button>
                            </form>
                        </motion.div>

                        <div className="flex gap-10 pt-8 border-t border-white/5 opacity-50">
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('domain.stats.tlds')}</div>
                                <div className="text-lg font-black text-white">500+</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('domain.stats.privacy')}</div>
                                <div className="text-lg font-black text-white">Whois+</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('domain.stats.activation')}</div>
                                <div className="text-lg font-black text-white">{t('domain.stats.instant')}</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Content - Unique Domain Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="relative lg:block hidden max-w-lg ml-auto"
                    >
                        <div className="absolute -inset-20 bg-[var(--color-brand-red)]/10 blur-[120px] rounded-full"></div>
                        <div className="relative bg-gradient-to-br from-white/[0.08] to-transparent border border-white/10 rounded-[2.5rem] p-1.5 backdrop-blur-3xl shadow-2xl overflow-hidden group">
                            <div className="bg-[#070707] rounded-[2.1rem] overflow-hidden p-8 space-y-8">
                                <div className="flex justify-between items-center mb-8">
                                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-brand-red)]/10 border border-[var(--color-brand-red)]/20 flex items-center justify-center text-[var(--color-brand-red)]">
                                        <Shield size={24} />
                                    </div>
                                    <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">{t('domain.visuals.protection')}</div>
                                </div>
                                <div className="space-y-6">
                                    {featuredTLDs.slice(0, 4).map((tld, i) => (
                                        <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                            <div className="font-black text-white tracking-tight">{tld.name}</div>
                                            <div className="text-xs font-black text-[var(--color-brand-red)] uppercase tracking-widest">{tld.price}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Features Grid ("Included Free") */}
                <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-32">
                    {[
                        {
                            icon: Shield,
                            title: t('domain.features.whois.title'),
                            desc: t('domain.features.whois.desc'),
                            color: "text-blue-500"
                        },
                        {
                            icon: Zap,
                            title: t('domain.features.dns.title'),
                            desc: t('domain.features.dns.desc'),
                            color: "text-yellow-500"
                        },
                        {
                            icon: Check,
                            title: t('domain.features.ownership.title'),
                            desc: t('domain.features.ownership.desc'),
                            color: "text-green-500"
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-2xl bg-[var(--color-bg-surface)] border border-white/5 hover:border-[var(--color-brand-red)]/30 group transition-colors duration-500"
                        >
                            <div className={`w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed font-medium">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Pricing Table / Grid */}
                <div className="max-w-5xl mx-auto mb-32">
                    <div className="flex justify-between items-end mb-12 px-4">
                        <div>
                            <h2 className="text-4xl font-black text-white tracking-tighter mb-2">{t('domain.pricing.title')}</h2>
                            <p className="text-[var(--color-text-muted)]">{t('domain.pricing.subtitle')}</p>
                        </div>
                        <a href="#" className="hidden md:flex items-center gap-2 text-[var(--color-brand-red)] font-bold hover:text-white transition-colors">
                            {t('domain.pricing.view_all')} <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {featuredTLDs.map((tld, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="relative p-6 rounded-2xl bg-[#0F0F0F] border border-white/5 hover:border-white/10 hover:bg-[#141414] transition-all group"
                            >
                                {tld.popular && (
                                    <div className="absolute top-4 right-4 px-2 py-0.5 rounded text-[10px] font-bold bg-[var(--color-brand-red)] text-white uppercase tracking-wider">
                                        {t('domain.pricing.popular')}
                                    </div>
                                )}
                                <div className="text-3xl font-black text-white mb-2 tracking-tight">{tld.name}</div>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-2xl font-bold text-[var(--color-brand-highlight)]">{tld.price}</span>
                                    <span className="text-xs text-[var(--color-text-muted)]">{t('domain.pricing.per_year')}</span>
                                </div>
                                <div className="space-y-2 mb-6">
                                    <div className="flex justify-between text-xs text-[var(--color-text-muted)]">
                                        <span>{t('domain.pricing.renewal')}</span>
                                        <span className="text-white font-medium">{tld.price}</span>
                                    </div>
                                    <div className="flex justify-between text-xs text-[var(--color-text-muted)]">
                                        <span>{t('domain.pricing.transfer')}</span>
                                        <span className="text-white font-medium">{tld.price}</span>
                                    </div>
                                </div>
                                <button className="w-full py-3 rounded-lg border border-white/10 text-sm font-bold text-white hover:bg-white hover:text-black transition-colors">
                                    {t('domain.pricing.search_tld').replace('{tld}', tld.name)}
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
