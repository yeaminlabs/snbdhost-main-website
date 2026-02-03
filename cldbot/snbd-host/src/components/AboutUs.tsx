import { Target, Users, Rocket, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export default function AboutUs() {
    const { t } = useLanguage();
    const values = [
        {
            icon: <Target className="w-6 h-6" />,
            title: t('about.mission.title'),
            desc: t('about.mission.desc')
        },
        {
            icon: <Eye className="w-6 h-6" />,
            title: t('about.vision.title'),
            desc: t('about.vision.desc')
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: t('about.community.title'),
            desc: t('about.community.desc')
        }
    ];

    return (
        <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--color-brand-red)] opacity-[0.03] blur-[150px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--color-brand-highlight)] opacity-[0.02] blur-[120px] rounded-full"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Side: Story */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-[var(--color-brand-red)] font-bold tracking-[0.2em] uppercase text-sm mb-4">{t('about.story_badge')}</h3>
                            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6 tracking-tighter uppercase">
                                {t('about.h2_1')} <br />
                                <span className="text-[var(--color-text-highlight)]">{t('about.h2_2')}</span>
                            </h2>
                            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
                                {t('about.desc')}
                            </p>
                        </div>

                        <div className="p-8 rounded-[32px] bg-[var(--color-bg-surface)] border border-[var(--color-border)] relative group transition-all hover:border-[var(--color-brand-red)]/30">
                            <div className="absolute top-4 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Rocket size={80} className="text-[var(--color-brand-red)]" />
                            </div>
                            <p className="text-xl text-[var(--color-text-primary)] italic relative z-10">
                                {t('about.quote')}
                            </p>
                            <div className="mt-6 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[var(--color-brand-red)] to-[var(--color-brand-highlight)] p-0.5">
                                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center font-bold text-white">SH</div>
                                </div>
                                <div>
                                    <div className="font-bold text-white text-sm">{t('about.founder')}</div>
                                    <div className="text-[var(--color-text-muted)] text-xs">{t('about.department')}</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Values Grid */}
                    <div className="grid gap-6">
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="flex gap-6 p-6 rounded-3xl bg-[var(--color-bg-surface)]/50 border border-[var(--color-border)] hover:bg-[var(--color-bg-surface)] transition-all group"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-[var(--color-bg-muted)] border border-[var(--color-border)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-brand-red)] transition-colors duration-500">
                                    <div className="text-white group-hover:scale-110 transition-transform duration-500">
                                        {v.icon}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-white mb-2">{v.title}</h4>
                                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                                        {v.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Final Vision Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-24 p-12 rounded-[40px] bg-gradient-to-br from-[var(--color-brand-red)] to-[var(--color-brand-dark-red)] text-center relative overflow-hidden group"
                >
                    <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t('about.cta_title')}</h2>
                        <p className="text-white/80 text-lg mb-8">
                            {t('about.cta_desc')}
                        </p>
                        <button className="px-8 py-4 bg-white text-[var(--color-brand-red)] font-extrabold rounded-full shadow-2xl hover:scale-105 transition-all active:scale-95">
                            {t('about.cta_btn')}
                        </button>
                    </div>

                    {/* Decorative floating shards */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>
                </motion.div>
            </div>
        </section>
    );
}
