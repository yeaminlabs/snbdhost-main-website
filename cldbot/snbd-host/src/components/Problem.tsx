import { AlertTriangle, Gauge, HelpCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export default function Problem() {
    const { t } = useLanguage();

    const problems = [
        {
            icon: <Gauge className="w-6 h-6 text-orange-500" />,
            title: t('problem.items.slow.title'),
            desc: t('problem.items.slow.desc')
        },
        {
            icon: <HelpCircle className="w-6 h-6 text-blue-500" />,
            title: t('problem.items.confusing.title'),
            desc: t('problem.items.confusing.desc')
        },
        {
            icon: <XCircle className="w-6 h-6 text-red-500" />,
            title: t('problem.items.fees.title'),
            desc: t('problem.items.fees.desc')
        },
        {
            icon: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
            title: t('problem.items.support.title'),
            desc: t('problem.items.support.desc')
        }
    ];
    return (
        <section className="py-24 bg-[var(--color-bg-dark)] border-t border-[var(--color-border)]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter">{t('problem.h2_1')} <br /> <span className="text-gradient-red">{t('problem.h2_2')}</span></h2>
                    <p className="text-[var(--color-text-secondary)] text-lg">
                        {t('problem.subtitle')}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {problems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="card group hover:bg-[var(--color-bg-card-hover)] text-center p-8"
                        >
                            <div className="w-12 h-12 mx-auto mb-6 bg-[rgba(255,255,255,0.03)] rounded-full flex items-center justify-center border border-[var(--color-border)] group-hover:border-[var(--color-border-hover)] transition-colors">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-xl font-medium text-[var(--color-text-primary)]">
                        {t('problem.fix_this')}
                    </p>
                </div>
            </div>
        </section>
    );
}
