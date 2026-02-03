import { Bot, Zap, Globe, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export default function Solution() {
    const { t } = useLanguage();

    const features = [
        {
            icon: <Bot className="w-8 h-8 text-[var(--color-brand-red)]" />,
            title: t('solution.items.ai.title'),
            desc: t('solution.items.ai.desc')
        },
        {
            icon: <Zap className="w-8 h-8 text-yellow-500" />,
            title: t('solution.items.bdix.title'),
            desc: t('solution.items.bdix.desc')
        },
        {
            icon: <Globe className="w-8 h-8 text-blue-500" />,
            title: t('solution.items.global.title'),
            desc: t('solution.items.global.desc')
        },
        {
            icon: <HeartHandshake className="w-8 h-8 text-green-500" />,
            title: t('solution.items.support.title'),
            desc: t('solution.items.support.desc')
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-purple-500" />,
            title: t('solution.items.security.title'),
            desc: t('solution.items.security.desc')
        }
    ];
    return (
        <section className="py-24 bg-[var(--color-bg-dark)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500 opacity-5 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <span className="text-[var(--color-brand-red)] text-sm font-bold tracking-widest uppercase mb-4 block">{t('solution.badge')}</span>
                    <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter uppercase">{t('solution.h2_1')} <span className="text-white">{t('solution.h2_2')}</span></h2>
                    <p className="text-[var(--color-text-secondary)] text-lg">
                        {t('solution.subtitle')}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`card p-8 group hover:bg-[var(--color-bg-card-hover)] ${i === 0 ? 'border-[var(--color-brand-red)]/50 bg-[var(--color-brand-red-dim)]/5' : ''}`}
                        >
                            <div className="mb-6 bg-[var(--color-bg-surface)] w-16 h-16 rounded-2xl flex items-center justify-center border border-[var(--color-border)] group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--color-brand-red)] transition-colors">{feature.title}</h3>
                            <p className="text-[var(--color-text-secondary)] leading-relaxed">
                                {feature.desc}
                            </p>
                            {i === 0 && (
                                <div className="mt-6 flex items-center text-sm font-medium text-[var(--color-brand-red)]">
                                    {t('solution.items.ai.recommended')} <ArrowRight className="w-4 h-4 ml-1" />
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {/* Last card is a CTA */}
                    <div className="card p-8 flex flex-col justify-center items-center text-center bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-surface)] border-dashed border-[var(--color-border-hover)]">
                        <h3 className="text-2xl font-bold mb-4">{t('solution.not_convinced')}</h3>
                        <p className="text-[var(--color-text-secondary)] mb-6">{t('solution.explore')}</p>
                        <button className="btn btn-secondary w-full">{t('solution.cta')}</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
