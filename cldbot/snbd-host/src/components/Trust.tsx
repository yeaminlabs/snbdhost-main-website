import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export default function Trust() {
    const { t } = useLanguage();

    const testimonials = [
        {
            quote: t('trust.testimonials.t1.quote'),
            author: t('trust.testimonials.t1.author'),
            role: t('trust.testimonials.t1.role'),
            rating: 5
        },
        {
            quote: t('trust.testimonials.t2.quote'),
            author: t('trust.testimonials.t2.author'),
            role: t('trust.testimonials.t2.role'),
            rating: 5
        },
        {
            quote: t('trust.testimonials.t3.quote'),
            author: t('trust.testimonials.t3.author'),
            role: t('trust.testimonials.t3.role'),
            rating: 5
        }
    ];

    return (
        <section className="py-24 bg-[var(--color-bg-dark)] border-t border-[var(--color-border)]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">{t('trust.title')}</h2>
                    <p className="text-[var(--color-text-secondary)]">{t('trust.subtitle')}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-[var(--color-bg-surface)] p-8 rounded-2xl border border-[var(--color-border)] relative"
                        >
                            <div className="flex gap-1 mb-4 text-yellow-500">
                                {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-lg italic mb-6 text-[var(--color-text-secondary)]">"{t.quote}"</p>
                            <div>
                                <div className="font-bold text-white">{t.author}</div>
                                <div className="text-sm text-[var(--color-text-muted)]">{t.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-[var(--color-border)] bg-[var(--color-bg-surface)]/20 rounded-2xl">
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white mb-2">99.9%</div>
                        <div className="text-sm text-[var(--color-text-secondary)] uppercase tracking-wider font-medium">{t('trust.stats.uptime')}</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white mb-2">10k+</div>
                        <div className="text-sm text-[var(--color-text-secondary)] uppercase tracking-wider font-medium">{t('trust.stats.sites')}</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white mb-2">2ms</div>
                        <div className="text-sm text-[var(--color-text-secondary)] uppercase tracking-wider font-medium">{t('trust.stats.latency')}</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white mb-2">24/7</div>
                        <div className="text-sm text-[var(--color-text-secondary)] uppercase tracking-wider font-medium">{t('trust.stats.support')}</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
