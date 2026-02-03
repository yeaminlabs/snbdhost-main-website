import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Shield, Globe, Cpu, ArrowRight, HardDrive, Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function SharedHosting() {
    const { t } = useLanguage();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

    const plans = {
        monthly: [
            {
                name: t('shared.plans.starter.name'),
                price: "387",
                desc: t('shared.plans.starter.desc'),
                features: [t('shared.features.f1'), t('shared.features.f2'), t('shared.features.f3'), t('shared.features.f4'), t('shared.features.f5')],
                highlight: false
            },
            {
                name: t('shared.plans.pro.name'),
                price: "747",
                desc: t('shared.plans.pro.desc'),
                features: [t('shared.features.f6'), t('shared.features.f7'), t('shared.features.f8'), t('shared.features.f9'), t('shared.features.f10'), t('shared.features.f11')],
                highlight: true
            },
            {
                name: t('shared.plans.business.name'),
                price: "1387",
                desc: t('shared.plans.business.desc'),
                features: [t('shared.features.f12'), t('shared.features.f13'), t('shared.features.f14'), t('shared.features.f15'), t('shared.features.f16')],
                highlight: false
            }
        ],
        yearly: [
            {
                name: t('shared.plans.starter.name'),
                price: "322",
                desc: t('shared.plans.starter.desc'),
                features: [t('shared.features.f1'), t('shared.features.f2'), t('shared.features.f3'), t('shared.features.f4'), t('shared.features.f5')],
                highlight: false
            },
            {
                name: t('shared.plans.pro.name'),
                price: "622",
                desc: t('shared.plans.pro.desc'),
                features: [t('shared.features.f6'), t('shared.features.f7'), t('shared.features.f8'), t('shared.features.f9'), t('shared.features.f10'), t('shared.features.f11')],
                highlight: true
            },
            {
                name: t('shared.plans.business.name'),
                price: "1155",
                desc: t('shared.plans.business.desc'),
                features: [t('shared.features.f12'), t('shared.features.f13'), t('shared.features.f14'), t('shared.features.f15'), t('shared.features.f16')],
                highlight: false
            }
        ]
    };

    return (
        <div className="bg-[#050505] min-h-screen selection:bg-[var(--color-brand-red)] selection:text-white">
            {/* Hero Section - Standardized Layout */}
            <section className="relative min-h-[calc(100vh-var(--header-height))] pt-32 pb-20 flex items-center overflow-hidden bg-[#050505]">
                {/* Ambient Background Glows */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-[var(--color-brand-red)] opacity-[0.05] blur-[150px] rounded-full"></div>
                    <div className="absolute top-[30%] -right-[5%] w-[30%] h-[30%] bg-blue-500 opacity-[0.03] blur-[120px] rounded-full"></div>
                </div>

                <div className="container relative z-10 mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        {/* Left Content - Standardized */}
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
                                    className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-inner shadow-white/5"
                                >
                                    <div className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-brand-highlight)] opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-brand-highlight)] shadow-[0_0_10px_var(--color-brand-highlight)]"></span>
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70">{t('shared.hero_badge')}</span>
                                </motion.div>
                            </div>

                            <div className="space-y-6">
                                <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.9] uppercase">
                                    {t('shared.hero_title_1')} <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-red)] via-[#FF4D4D] to-orange-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.15)]">{t('shared.hero_title_2')}</span>
                                </h1>

                                <p className="text-lg text-white/50 max-w-md leading-relaxed font-medium">
                                    {t('shared.hero_subtitle')}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="group bg-[var(--color-brand-red)] hover:bg-[#a00000] text-white px-8 py-3.5 rounded-xl font-black uppercase tracking-tight transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 flex items-center gap-3 text-sm">
                                    {t('shared.cta_start')}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="px-8 py-3.5 rounded-xl border border-white/10 bg-white/5 text-white font-black uppercase tracking-tight hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 text-sm">
                                    {t('shared.cta_specs')}
                                </button>
                            </div>

                            {/* Quick Stats Row - Standardized */}
                            <div className="flex gap-10 pt-8 border-t border-white/5 opacity-50">
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('shared.stat_drive')}</div>
                                    <div className="text-lg font-black text-white">Gen5 Stack</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('shared.stat_network')}</div>
                                    <div className="text-lg font-black text-white">10 Gbps</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('shared.stat_latency')}</div>
                                    <div className="text-lg font-black text-white">12ms (BD)</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Content - Maintained Unique Visual */}
                        <div className="relative hidden lg:block h-[500px] w-full perspective-1000">
                            <motion.div
                                className="absolute inset-0 flex items-center justify-end"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="relative bg-gradient-to-br from-white/[0.1] to-transparent border border-white/10 rounded-[2rem] p-1 backdrop-blur-3xl shadow-2xl group overflow-hidden max-w-lg w-full">
                                    <div className="bg-[#070707] rounded-[1.7rem] overflow-hidden">
                                        {/* Console Header */}
                                        <div className="bg-white/[0.02] border-b border-white/5 p-4 flex items-center justify-between">
                                            <div className="flex gap-1.5">
                                                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                                                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                                                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                                            </div>
                                            <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">CLUSTER-01.BD</span>
                                            <div className="w-8 h-1 bg-white/5 rounded-full"></div>
                                        </div>

                                        <div className="p-8 space-y-8">
                                            {/* Metrics Grid */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                                                    <div className="text-[9px] text-white/30 uppercase mb-2 font-black tracking-widest">{t('shared.visuals.latency')}</div>
                                                    <div className="text-3xl font-black text-white">12<span className="text-base text-white/40 ml-1">ms</span></div>
                                                </div>
                                                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                                                    <div className="text-[9px] text-white/30 uppercase mb-2 font-black tracking-widest">{t('shared.visuals.uptime')}</div>
                                                    <div className="text-3xl font-black text-white">99.9<span className="text-base text-white/40 ml-1">%</span></div>
                                                </div>
                                            </div>

                                            {/* Resource Graph */}
                                            <div className="space-y-4">
                                                <div className="flex justify-between items-center">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-2xl bg-[var(--color-brand-red)]/10 flex items-center justify-center text-[var(--color-brand-red)] border border-[var(--color-brand-red)]/20">
                                                            <Cpu size={20} />
                                                        </div>
                                                        <div>
                                                            <div className="text-[10px] text-white/30 uppercase font-black tracking-widest">{t('shared.visuals.cpu_threads')}</div>
                                                            <div className="text-sm font-black text-white uppercase">{t('shared.visuals.scaling_active')}</div>
                                                        </div>
                                                    </div>
                                                    <span className="px-3 py-1 rounded bg-green-500/10 border border-green-500/20 text-[9px] font-black text-green-500 uppercase tracking-widest">{t('shared.visuals.optimized')}</span>
                                                </div>
                                                <div className="h-20 flex items-end gap-1 px-1">
                                                    {[40, 60, 45, 80, 55, 90, 70, 85, 60, 95].map((h, i) => (
                                                        <motion.div
                                                            key={i}
                                                            initial={{ height: 0 }}
                                                            animate={{ height: `${h}%` }}
                                                            transition={{ delay: 0.5 + (i * 0.05), duration: 1 }}
                                                            className="flex-1 bg-gradient-to-t from-[var(--color-brand-red)] to-[#FF4D4D] rounded-t-sm opacity-80"
                                                        ></motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Bottom Bar */}
                                        <div className="bg-white/[0.02] p-5 flex items-center justify-between border-t border-white/5">
                                            <div className="flex items-center gap-4">
                                                <span className="text-[9px] font-mono text-white/20 uppercase">{t('shared.visuals.core_status')}:</span>
                                                <div className="flex gap-1">
                                                    {[...Array(5)].map((_, i) => <div key={i} className="w-2 h-2 rounded-sm bg-green-500 ring-4 ring-green-500/10"></div>)}
                                                </div>
                                            </div>
                                            <span className="text-[9px] font-mono text-white/20 uppercase">v4.8.1-stable</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section - Aligned with Landing Page */}
            <section className="py-24 bg-[var(--color-bg-dark)] text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-brand-red)] opacity-[0.03] blur-[150px] rounded-full pointer-events-none"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">{t('shared.pricing_title')}</h2>
                        <p className="text-[var(--color-text-secondary)] text-xl mb-8">
                            {t('shared.pricing_subtitle')}
                        </p>

                        {/* Toggle */}
                        <div className="inline-flex bg-[var(--color-bg-surface)] p-1 rounded-full border border-[var(--color-border)] relative">
                            <button
                                onClick={() => setBillingCycle('monthly')}
                                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all relative z-10 ${billingCycle === 'monthly' ? 'text-white' : 'text-[var(--color-text-muted)]'}`}
                            >
                                {t('shared.monthly')}
                            </button>
                            <button
                                onClick={() => setBillingCycle('yearly')}
                                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all relative z-10 ${billingCycle === 'yearly' ? 'text-white' : 'text-[var(--color-text-muted)]'}`}
                            >
                                {t('shared.yearly')} <span className="text-[var(--color-brand-red)] text-xs ml-1">-20%</span>
                            </button>
                            <div
                                className={`absolute top-1 bottom-1 w-1/2 bg-[var(--color-bg-card)] rounded-full shadow-lg transition-transform duration-300 ${billingCycle === 'monthly' ? 'left-1 translate-x-0' : 'left-0 translate-x-[96%]'}`}
                            ></div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <AnimatePresence mode="wait">
                            {(plans as any)[billingCycle].map((plan: any, i: number) => (
                                <motion.div
                                    key={`${billingCycle}-${i}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`card relative p-8 flex flex-col items-start text-left ${plan.highlight ? 'border-[var(--color-brand-red)] shadow-[0_0_30px_-10px_var(--color-brand-red-dim)] scale-105 z-10' : 'hover:border-[var(--color-border-hover)]'}`}
                                >
                                    {plan.highlight && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--color-brand-red)] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                            {t('shared.popular_badge')}
                                        </div>
                                    )}

                                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                    <div className="flex items-baseline gap-1 mb-6">
                                        <span className="text-[var(--color-text-muted)] text-xl mr-1">{t('shared.price_currency')}</span>
                                        <span className="text-4xl font-bold">{plan.price}</span>
                                        <span className="text-[var(--color-text-secondary)]">{t('shared.per_month')}</span>
                                    </div>
                                    <p className="text-sm text-[var(--color-text-secondary)] mb-6 pb-6 border-b border-[var(--color-border)] w-full">
                                        {plan.desc}
                                    </p>

                                    <ul className="space-y-4 mb-8 flex-1 w-full">
                                        {plan.features.map((feat: string, idx: number) => (
                                            <li key={idx} className="flex items-center gap-3 text-sm">
                                                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-[var(--color-brand-red)]/20 text-[var(--color-brand-red)]' : 'bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)]'}`}>
                                                    <Check size={12} />
                                                </div>
                                                <span className="text-[var(--color-text-secondary)] group-hover:text-white transition-colors">{feat}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button className={`w-full py-3 rounded-lg font-bold transition-all ${plan.highlight ? 'bg-[var(--color-brand-red)] text-white shadow-lg hover:shadow-[0_0_20px_var(--color-brand-red-glow)] hover:-translate-y-1' : 'bg-[var(--color-bg-surface)] hover:bg-[var(--color-bg-card-hover)] border border-[var(--color-border)]'}`}>
                                        {t('shared.cta_choose').replace('{plan}', plan.name)}
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="mt-16">
                        <button className="text-[var(--color-text-secondary)] hover:text-white flex items-center gap-2 mx-auto text-sm border-b border-transparent hover:border-[var(--color-text-secondary)] transition-all">
                            <Info size={16} /> {t('shared.compare_link')}
                        </button>
                    </div>
                </div>
            </section>

            {/* Infrastructure & Partners Section */}
            <section className="py-24 relative bg-[#050505] overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10">
                    {/* Features - Split Layout Refined */}
                    <div className="grid lg:grid-cols-2 gap-20 lg:gap-24 items-center mb-32">
                        <div className="relative order-2 lg:order-1">
                            <div className="absolute -inset-20 bg-blue-500/5 blur-[120px] rounded-full"></div>
                            <div className="grid grid-cols-2 gap-5 relative z-10">
                                {[
                                    { icon: Cpu, label: t('shared.visuals.litespeed.label'), desc: t('shared.visuals.litespeed.desc') },
                                    { icon: HardDrive, label: t('shared.visuals.nvme.label'), desc: t('shared.visuals.nvme.desc') },
                                    { icon: Globe, label: t('shared.visuals.bdix.label'), desc: t('shared.visuals.bdix.desc') },
                                    { icon: Shield, label: t('shared.visuals.imunify.label'), desc: t('shared.visuals.imunify.desc') }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.2)' }}
                                        className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-2xl transition-all group"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-5 text-[var(--color-brand-red)] group-hover:scale-110 transition-transform">
                                            <item.icon size={24} />
                                        </div>
                                        <h4 className="text-sm font-black text-white uppercase mb-2 tracking-tight">{item.label}</h4>
                                        <p className="text-[11px] text-white/40 font-medium leading-relaxed">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-8 order-1 lg:order-2">
                            <div className="space-y-5">
                                <span className="text-[var(--color-brand-red)] font-black uppercase tracking-[0.4em] text-[10px]">{t('shared.infra.badge')}</span>
                                <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase leading-[0.9]">
                                    {t('shared.infra.title_1')} <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-white/30 to-white/5">{t('shared.infra.title_2')}</span>
                                </h2>
                                <p className="text-lg text-white/50 leading-relaxed font-medium">
                                    {t('shared.infra.desc')}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-8 pt-4">
                                <div className="space-y-2">
                                    <div className="text-2xl font-black text-white">99.99%</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30 leading-none">{t('shared.infra.sla')}</div>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-2xl font-black text-white">24/7/365</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30 leading-none">{t('shared.infra.monitoring')}</div>
                                </div>
                            </div>

                            <ul className="space-y-5 pt-8">
                                <li className="flex items-center gap-5 text-sm font-black text-white group cursor-default">
                                    <div className="w-2 h-2 rounded-full bg-[var(--color-brand-red)] shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-all group-hover:scale-150"></div>
                                    {t('shared.infra.feat_isolation')}
                                </li>
                                <li className="flex items-center gap-5 text-sm font-black text-white group cursor-default">
                                    <div className="w-2 h-2 rounded-full bg-[var(--color-brand-red)] shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-all group-hover:scale-150"></div>
                                    {t('shared.infra.feat_disaster')}
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Tech Marquee - Refined Spacing */}
                    <div className="text-center pt-24 border-t border-white/5 pb-16">
                        <p className="text-[10px] font-black text-white/10 uppercase tracking-[0.6em] mb-12">{t('shared.tech_marquee')}</p>
                        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-20 grayscale hover:opacity-50 transition-all duration-700">
                            {['CPANEL', 'LITESPEED', 'CLOUDLINUX', 'JETBACKUP', 'IMUNIFY360', 'SOFTACULOUS'].map(tech => (
                                <span key={tech} className="text-xl md:text-2xl font-black text-white tracking-[0.2em]">{tech}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
