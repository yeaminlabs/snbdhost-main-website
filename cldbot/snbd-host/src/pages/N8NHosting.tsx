import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Workflow, ArrowRight, CheckCircle, Terminal } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function N8NHosting() {
    const { t } = useLanguage();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
    return (
        <div className="pt-[var(--header-height)]">
            {/* Hero Section - Standardized Layout */}
            <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 overflow-hidden bg-[#050505]">
                {/* Ambient Background Glows */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-[var(--color-brand-red)] opacity-[0.05] blur-[150px] rounded-full"></div>
                </div>

                <div className="container relative z-10 mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        {/* Left Content - Master Standard */}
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
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70">{t('n8n.hero_badge')}</span>
                                </motion.div>
                            </div>

                            <div className="space-y-6">
                                <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.9] uppercase">
                                    {t('n8n.hero_title_1')} <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-red)] via-[#FF4D4D] to-orange-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.15)]">{t('n8n.hero_title_2')}</span> <br />
                                    {t('n8n.hero_title_3')}
                                </h1>
                                <p className="text-lg text-white/50 leading-relaxed max-w-md font-medium">
                                    {t('n8n.hero_subtitle')}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="group bg-[var(--color-brand-red)] hover:bg-[#a00000] text-white px-8 py-3.5 rounded-xl font-black uppercase tracking-tight transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 flex items-center gap-3 text-sm">
                                    {t('n8n.cta_deploy')}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="px-8 py-3.5 rounded-xl border border-white/10 bg-white/5 text-white font-black uppercase tracking-tight hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 text-sm">
                                    {t('n8n.cta_specs')}
                                </button>
                            </div>

                            {/* Quick Stats Row - Standardized */}
                            <div className="flex gap-10 pt-8 border-t border-white/5 opacity-50">
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('n8n.stats.stack')}</div>
                                    <div className="text-lg font-black text-white">Docker</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('n8n.stats.network')}</div>
                                    <div className="text-lg font-black text-white">BDIX</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('n8n.stats.storage')}</div>
                                    <div className="text-lg font-black text-white">NVMe</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Content - Unique n8n Visual */}
                        <div className="relative h-[550px] flex items-center justify-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1, delay: 0.4 }}
                                className="relative z-20 w-full max-w-md bg-gradient-to-br from-white/[0.08] to-transparent border border-white/10 rounded-[2.5rem] p-1 backdrop-blur-3xl shadow-2xl group overflow-hidden"
                            >
                                <div className="bg-[#070707] rounded-[2.1rem] overflow-hidden">
                                    {/* Console Header */}
                                    <div className="bg-white/[0.02] border-b border-white/5 p-4 flex items-center justify-between">
                                        <div className="flex gap-1.5">
                                            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                                        </div>
                                        <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">n8n@docker:5678</span>
                                        <div className="w-8 h-1 bg-white/5 rounded-full"></div>
                                    </div>

                                    <div className="p-8 font-mono text-xs space-y-4">
                                        <div className="flex gap-2">
                                            <span className="text-green-400">root@snbd:</span>
                                            <span className="text-white">~# n8n start --docker</span>
                                        </div>
                                        <div className="text-zinc-500">{t('n8n.console.found').split(' ')[0]} {t('n8n.console.found').includes('Docker') ? 'images...' : 'ইমেজ...'} <span className="text-blue-400 font-bold">{t('n8n.console.found')}</span></div>
                                        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                                            <motion.div
                                                animate={{ width: "100%" }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="h-full bg-[var(--color-brand-red)]"
                                            />
                                        </div>
                                        <div className="text-zinc-400 pt-2 space-y-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                                {t('n8n.console.engine')}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                                {t('n8n.console.queue')}
                                            </div>
                                        </div>
                                        <div className="pt-6 text-[var(--color-brand-highlight)] font-black text-center border-t border-white/5 tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-brand-red)] to-orange-500 uppercase">
                                            {t('n8n.console.active')} : 5678
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Node Icons - Master Polish */}
                            {[
                                { icon: <Workflow className="w-5 h-5" />, label: t('n8n.visuals.flow'), delay: 0, r: 220, angle: 45 },
                                { icon: <Zap className="w-5 h-5" />, label: t('n8n.visuals.hook'), delay: 1, r: 220, angle: 135 },
                                { icon: <Terminal className="w-5 h-5" />, label: t('n8n.visuals.exec'), delay: 2, r: 220, angle: 225 },
                                { icon: <CheckCircle className="w-5 h-5" />, label: t('n8n.visuals.sync'), delay: 3, r: 220, angle: 315 }
                            ].map((node, i) => {
                                const x = Math.cos((node.angle * Math.PI) / 180) * node.r;
                                const y = Math.sin((node.angle * Math.PI) / 180) * node.r;

                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x, y }}
                                        animate={{
                                            opacity: 1,
                                            x: [x, x + 5, x],
                                            y: [y, y - 8, y],
                                        }}
                                        transition={{
                                            duration: 5,
                                            repeat: Infinity,
                                            delay: node.delay,
                                            ease: "easeInOut"
                                        }}
                                        style={{ left: '50%', top: '50%', translateX: '-50%', translateY: '-50%' }}
                                        className="absolute z-30 p-4 rounded-2xl bg-[#0A0A0A]/90 border border-white/10 backdrop-blur-xl flex flex-col items-center gap-1 group hover:border-[var(--color-brand-red)] transition-all shadow-2xl"
                                    >
                                        <div className="text-[var(--color-brand-red)] group-hover:scale-110 transition-transform">{node.icon}</div>
                                        <span className="text-[8px] font-black text-white/30 tracking-widest uppercase">{node.label}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Pulsing Core Background Glow */}
            <div className="absolute w-[400px] h-[400px] bg-[var(--color-brand-red)] opacity-5 blur-[100px] rounded-full"></div>

            {/* Features Showcase: "What I can Do with N8N Hosting?" */}
            <section className="py-32 relative bg-black overflow-hidden">
                {/* Subtle Background Accent */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-brand-red)] opacity-[0.03] blur-[150px] rounded-full pointer-events-none"></div>

                <div className="container relative z-10 mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
                            {t('n8n.features_title').split(' ')[0]} <span className="text-[var(--color-brand-red)]">{t('n8n.features_title').split(' ').slice(1).join(' ')}</span>
                        </h2>
                        <div className="h-1 w-16 bg-[var(--color-brand-red)] mx-auto rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                icon: <Workflow className="w-8 h-8" />,
                                title: t('n8n.features.f1.title'),
                                desc: t('n8n.features.f1.desc')
                            },
                            {
                                icon: <Zap className="w-8 h-8" />,
                                title: t('n8n.features.f2.title'),
                                desc: t('n8n.features.f2.desc')
                            },
                            {
                                icon: <ArrowRight className="w-8 h-8 rotate-[-45deg]" />,
                                title: t('n8n.features.f3.title'),
                                desc: t('n8n.features.f3.desc')
                            },
                            {
                                icon: <Terminal className="w-8 h-8" />,
                                title: t('n8n.features.f4.title'),
                                desc: t('n8n.features.f4.desc')
                            },
                            {
                                icon: <CheckCircle className="w-8 h-8" />,
                                title: t('n8n.features.f5.title'),
                                desc: t('n8n.features.f5.desc')
                            },
                            {
                                icon: <Zap className="w-8 h-8 fill-current" />,
                                title: t('n8n.features.f6.title'),
                                desc: t('n8n.features.f6.desc')
                            }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group p-8 rounded-[30px] bg-[#0A0A0A] border border-white/5 hover:border-[var(--color-brand-red)]/30 transition-all duration-500 hover:shadow-2xl flex flex-col items-center text-center"
                            >
                                <div className="w-12 h-12 rounded-[18px] bg-[var(--color-brand-red)]/10 border border-[var(--color-brand-red)]/20 flex items-center justify-center mb-6 group-hover:bg-[var(--color-brand-red)] group-hover:text-white group-hover:scale-110 transition-all duration-500 text-[var(--color-brand-red)]">
                                    {feature.icon}
                                </div>
                                <h3 className="text-lg font-black text-white mb-4 tracking-tight leading-tight group-hover:text-[var(--color-brand-highlight)] transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm font-medium">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-32 bg-black relative">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">{t('n8n.instance.title')}</h2>
                        <p className="text-[var(--color-text-secondary)] text-base mb-8">{t('n8n.instance.subtitle')}</p>

                        {/* Billing Cycle Toggle */}
                        <div className="inline-flex items-center p-1 bg-[#0A0A0A] border border-white/5 rounded-2xl mb-8">
                            <button
                                onClick={() => setBillingCycle('monthly')}
                                className={`px-8 py-3 rounded-xl text-sm font-black transition-all ${billingCycle === 'monthly' ? 'bg-[var(--color-brand-red)] text-white shadow-lg' : 'text-[var(--color-text-muted)] hover:text-white'}`}
                            >
                                {t('n8n.instance.cycle.monthly')}
                            </button>
                            <button
                                onClick={() => setBillingCycle('yearly')}
                                className={`px-8 py-3 rounded-xl text-sm font-black transition-all flex items-center gap-2 ${billingCycle === 'yearly' ? 'bg-[var(--color-brand-red)] text-white shadow-lg' : 'text-[var(--color-text-muted)] hover:text-white'}`}
                            >
                                {t('n8n.instance.cycle.yearly')}
                                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-[var(--color-brand-highlight)]">{t('n8n.instance.cycle.free')}</span>
                            </button>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                name: "n8n 1G",
                                price: 1.63,
                                desc: "Ideal for personal use and simple API automations.",
                                specs: { cpu: "1 Core", ram: "1 GB", nvme: "10 GB", db: "SQLite", workers: "Standard Mode" }
                            },
                            {
                                name: "n8n 2G",
                                price: 3.25,
                                popular: true,
                                desc: "Perfect for n8n learners.",
                                specs: { cpu: "1 Core", ram: "2 GB", nvme: "20 GB", db: "SQLite", workers: "Standard Mode" }
                            },
                            {
                                name: "n8n 3G",
                                price: 4.88,
                                desc: "Recommended for production environments requiring stability.",
                                specs: { cpu: "1.5 Core", ram: "3 GB", nvme: "30 GB", db: "PostgreSQL", workers: "Standard Mode" }
                            },
                            {
                                name: "n8n 4G",
                                price: 6.50,
                                desc: "Built for power users and more complex workflows.",
                                specs: { cpu: "2 Core", ram: "4 GB", nvme: "40 GB", db: "PostgreSQL", workers: "Standard Mode" }
                            },
                            {
                                name: "n8n 6G",
                                price: 9.76,
                                desc: "Optimized for high-volume concurrent tasks using Queue Mode.",
                                specs: { cpu: "3 Core", ram: "6 GB", nvme: "60 GB", db: "PostgreSQL", workers: "10 Workers" }
                            },
                            {
                                name: "n8n 8G",
                                price: 13.01,
                                desc: "Enterprise-grade hosting for mission-critical automation.",
                                specs: { cpu: "4 Core", ram: "8 GB", nvme: "80 GB", db: "PostgreSQL", workers: "20 Workers" }
                            }
                        ].map((plan, i) => {
                            const displayPrice = billingCycle === 'monthly' ? plan.price : (plan.price * 10).toFixed(2);

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`p-8 rounded-[35px] border transition-all relative group flex flex-col ${plan.popular ? 'bg-[#0E0E0E] border-[var(--color-brand-red)]/50 shadow-2xl' : 'bg-[#060606] border-white/5 hover:border-white/10'}`}
                                >
                                    {plan.popular && (
                                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[var(--color-brand-red)] text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-[0.2em] shadow-xl z-20">
                                            {t('n8n.instance.popular')}
                                        </div>
                                    )}

                                    <div className="mb-8">
                                        <h3 className="text-2xl font-black text-white mb-2 tracking-tighter uppercase">{plan.name}</h3>
                                        <p className="text-xs text-[var(--color-text-muted)] leading-relaxed h-8">
                                            {plan.desc}
                                        </p>
                                    </div>

                                    <div className="flex items-baseline gap-1 mb-8">
                                        <span className="text-sm text-white font-bold opacity-50">$</span>
                                        <span className="text-5xl font-black text-white tracking-tighter">{displayPrice}</span>
                                        <span className="text-xs text-[var(--color-text-muted)] font-bold uppercase tracking-widest ml-1">/{billingCycle === 'monthly' ? (t('pricing.monthly_label') || 'mo') : (t('pricing.yearly_label') || 'yr')}</span>
                                    </div>

                                    <div className="space-y-4 mb-10 flex-grow">
                                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                                            <span className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest">{t('n8n.instance.specs.cpu')}</span>
                                            <span className="text-xs font-bold text-white uppercase">{plan.specs.cpu}</span>
                                        </div>
                                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                                            <span className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest">{t('n8n.instance.specs.ram')}</span>
                                            <span className="text-xs font-bold text-white uppercase">{plan.specs.ram}</span>
                                        </div>
                                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                                            <span className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest">{t('n8n.instance.specs.nvme')}</span>
                                            <span className="text-xs font-bold text-white uppercase">{plan.specs.nvme}</span>
                                        </div>
                                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                                            <span className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest">{t('n8n.instance.specs.db')}</span>
                                            <span className="text-xs font-bold text-white uppercase">{plan.specs.db}</span>
                                        </div>
                                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                                            <span className="text-[10px] font-black text-[var(--color-text-muted)] uppercase tracking-widest">{t('n8n.instance.specs.flow')}</span>
                                            <span className="text-xs font-bold text-[var(--color-brand-highlight)] uppercase">{plan.specs.workers}</span>
                                        </div>
                                    </div>

                                    <ul className="space-y-4 mb-10">
                                        <li className="flex items-center gap-3 text-xs text-white/70 font-bold uppercase tracking-tight">
                                            <CheckCircle size={14} className="text-green-500" />
                                            {t('n8n.instance.benefits.deploy')}
                                        </li>
                                        <li className="flex items-center gap-3 text-xs text-white/70 font-bold uppercase tracking-tight">
                                            <CheckCircle size={14} className="text-green-500" />
                                            {t('n8n.instance.benefits.backup')}
                                        </li>
                                    </ul>

                                    <button className={`w-full py-5 rounded-[22px] font-black transition-all text-sm uppercase tracking-widest ${plan.popular ? 'bg-[var(--color-brand-red)] text-white hover:shadow-[0_0_30px_rgba(193,0,0,0.3)]' : 'bg-white/5 text-white hover:bg-white/10 border border-white/5'}`}>
                                        {t('n8n.instance.cta')}
                                    </button>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="mt-20 text-center">
                        <p className="text-[var(--color-text-muted)] text-sm font-medium">
                            {t('n8n.instance.footer')} <br />
                            <span className="text-[var(--color-brand-red)] cursor-pointer hover:underline">{t('n8n.instance.footer_custom')}</span>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
