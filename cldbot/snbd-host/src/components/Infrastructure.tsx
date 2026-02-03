import { Cpu, Zap, Globe, Mail, ShieldCheck, Database } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

import cpanel from '../assets/cpanel.png';
import webuzo from '../assets/webuzo.png';
import cloudlinux from '../assets/cloudlinux.png';
import linode from '../assets/linode.png';
import litespeed from '../assets/litespeed.png';

export default function Infrastructure() {
    const { t } = useLanguage();
    const partners = [
        { name: 'cPanel', logo: cpanel },
        { name: 'webuzo', logo: webuzo },
        { name: 'CloudLinux', logo: cloudlinux },
        { name: 'LiteSpeed', logo: litespeed },
        { name: 'Linode', logo: linode }
    ];

    return (
        <section className="py-24 bg-[var(--color-bg-dark)] relative overflow-hidden">
            {/* Background Branding */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl mx-auto opacity-10 blur-3xl pointer-events-none">
                <div className="h-[400px] w-full bg-[var(--color-brand-red)] rounded-full"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Partner Trust Row */}
                <div className="mb-24">
                    <p className="text-center text-[var(--color-text-muted)] text-sm font-semibold uppercase tracking-[0.2em] mb-10">
                        {t('infra.partner_badge')}
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 hover:opacity-100 transition-all duration-700">
                        {partners.map((p, i) => (
                            <img
                                key={i}
                                src={p.logo}
                                alt={p.name}
                                className="h-6 md:h-8 w-auto object-contain brightness-0 invert opacity-80 hover:opacity-100 hover:brightness-100 hover:invert-0 transition-all duration-300"
                            />
                        ))}
                    </div>
                </div>

                {/* Main Content: Portrait Server Idea */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                        {t('infra.h2_1')} <span className="text-[var(--color-brand-highlight)]">{t('infra.h2_2')}</span> & <br />
                        <span className="text-[var(--color-brand-red)]">{t('infra.h2_4')}</span> {t('infra.h2_3')}
                    </h2>
                    <p className="max-w-2xl mx-auto text-[var(--color-text-secondary)] text-lg">
                        {t('infra.subtitle')}
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-12 items-center max-w-6xl mx-auto">
                    {/* Left Features */}
                    <div className="space-y-12">
                        <div className="flex gap-6 items-start group">
                            <div className="w-12 h-12 rounded-2xl bg-[var(--color-bg-surface)] border border-[var(--color-border)] flex items-center justify-center shrink-0 group-hover:border-[var(--color-brand-red)] transition-colors">
                                <Zap className="w-6 h-6 text-[var(--color-brand-red)]" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2 text-white">{t('infra.features.scripts.title')}</h4>
                                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                                    {t('infra.features.scripts.desc')}
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-6 items-start group">
                            <div className="w-12 h-12 rounded-2xl bg-[var(--color-bg-surface)] border border-[var(--color-border)] flex items-center justify-center shrink-0 group-hover:border-[var(--color-brand-red)] transition-colors">
                                <Globe className="w-6 h-6 text-[var(--color-brand-red)]" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2 text-white">{t('infra.features.edge.title')}</h4>
                                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                                    {t('infra.features.edge.desc')}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Center: Portrait Server Card (User's Idea) */}
                    <div className="relative order-first lg:order-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border border-[var(--color-border)] rounded-[40px] p-6 shadow-2xl relative overflow-hidden"
                        >
                            {/* Server Blade Visual */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-red)] opacity-10 blur-3xl"></div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-center mb-10">
                                    <div className="flex gap-1.5">
                                        {[1, 2, 3].map(i => <div key={i} className="w-2 h-2 rounded-full bg-[var(--color-brand-red)] animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>)}
                                    </div>
                                    <span className="text-[10px] uppercase tracking-widest text-[var(--color-brand-red)] font-bold border border-[var(--color-brand-red)]/30 px-2 py-0.5 rounded">{t('infra.node_active')}</span>
                                </div>

                                <div className="space-y-6">
                                    <div className="p-4 rounded-3xl bg-black/40 border border-white/5">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-xs text-[var(--color-text-muted)]">{t('infra.stats.processor')}</span>
                                            <Cpu className="w-4 h-4 text-[var(--color-brand-highlight)]" />
                                        </div>
                                        <div className="text-lg font-bold text-white uppercase tracking-tight">AMD EPYC™ 9654</div>
                                        <div className="text-[10px] text-[var(--color-brand-highlight)] font-mono">96 CORES / 192 THREADS</div>
                                    </div>

                                    <div className="p-4 rounded-3xl bg-black/40 border border-white/5">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-xs text-[var(--color-text-muted)]">{t('infra.stats.storage')}</span>
                                            <Database className="w-4 h-4 text-[var(--color-brand-highlight)]" />
                                        </div>
                                        <div className="text-lg font-bold text-white uppercase tracking-tight">NVMe Gen5 SSD</div>
                                        <div className="text-[10px] text-[var(--color-brand-highlight)] font-mono">R: 14,000MB/s | W: 12,000MB/s</div>
                                    </div>

                                    <div className="p-4 rounded-3xl bg-black/40 border border-white/5">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-xs text-[var(--color-text-muted)]">{t('infra.stats.uptime')}</span>
                                            <ShieldCheck className="w-4 h-4 text-green-500" />
                                        </div>
                                        <div className="text-lg font-bold text-white uppercase tracking-tight">{t('infra.stats.stability')}</div>
                                        <div className="text-[10px] text-green-500 font-mono">GUARANTEED 99.99%</div>
                                    </div>
                                </div>

                                <div className="mt-10 pt-6 border-t border-white/5">
                                    <div className="text-[10px] text-center text-[var(--color-text-muted)] mb-4 uppercase tracking-[0.3em]">{t('infra.health')}</div>
                                    <div className="flex gap-1 h-1">
                                        {Array.from({ length: 40 }).map((_, i) => (
                                            <div key={i} className={`flex-1 rounded-full ${i < 30 ? 'bg-[var(--color-brand-red)]' : 'bg-zinc-800'}`}></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Decorative background glow behind portrait */}
                        <div className="absolute -inset-4 bg-[var(--color-brand-red)] opacity-10 blur-[60px] rounded-[50px] -z-10 animate-pulse-glow"></div>
                    </div>

                    {/* Right Features */}
                    <div className="space-y-12">
                        <div className="flex lg:flex-row-reverse gap-6 items-start group">
                            <div className="w-12 h-12 rounded-2xl bg-[var(--color-bg-surface)] border border-[var(--color-border)] flex items-center justify-center shrink-0 group-hover:border-[var(--color-brand-highlight)] transition-colors lg:text-right">
                                <Mail className="w-6 h-6 text-[var(--color-brand-highlight)]" />
                            </div>
                            <div className="lg:text-right">
                                <h4 className="text-xl font-bold mb-2 text-white">{t('infra.features.smtp.title')}</h4>
                                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                                    {t('infra.features.smtp.desc')}
                                </p>
                            </div>
                        </div>
                        <div className="flex lg:flex-row-reverse gap-6 items-start group">
                            <div className="w-12 h-12 rounded-2xl bg-[var(--color-bg-surface)] border border-[var(--color-border)] flex items-center justify-center shrink-0 group-hover:border-[var(--color-brand-highlight)] transition-colors">
                                <ShieldCheck className="w-6 h-6 text-[var(--color-brand-highlight)]" />
                            </div>
                            <div className="lg:text-right">
                                <h4 className="text-xl font-bold mb-2 text-white">{t('infra.features.ddos.title')}</h4>
                                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                                    {t('infra.features.ddos.desc')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
