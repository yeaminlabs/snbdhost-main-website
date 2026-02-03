import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Plan {
    name: string;
    price: string;
    description?: string; // Add if used
    desc?: string;        // Compatibility with current usage
    features: string[];
    highlight: boolean;
}

interface PlanGroup {
    monthly: Plan[];
    yearly: Plan[];
}

const plans = (t: any): PlanGroup => ({
    monthly: [
        {
            name: t('shared.plans.starter.name'),
            price: "4.99",
            desc: t('shared.plans.starter.desc'),
            features: [t('shared.features.f1'), t('shared.features.f2'), t('shared.features.f3'), t('shared.features.f4'), t('shared.features.f5')],
            highlight: false
        },
        {
            name: t('shared.plans.pro.name'),
            price: "12.99",
            desc: t('shared.plans.pro.desc'),
            features: [t('shared.features.f6'), t('shared.features.f7'), t('shared.features.f8'), t('shared.features.f9'), t('shared.features.f10'), t('shared.features.f11')],
            highlight: true
        },
        {
            name: t('shared.plans.business.name'),
            price: "29.99",
            desc: t('shared.plans.business.desc'),
            features: [t('shared.features.f12'), t('shared.features.f13'), t('shared.features.f14'), t('shared.features.f15'), t('shared.features.f16')],
            highlight: false
        }
    ],
    yearly: [
        {
            name: t('shared.plans.starter.name'),
            price: "3.99",
            desc: t('shared.plans.starter.desc'),
            features: [t('shared.features.f1'), t('shared.features.f2'), t('shared.features.f3'), t('shared.features.f4'), t('shared.features.f5')],
            highlight: false
        },
        {
            name: t('shared.plans.pro.name'),
            price: "9.99",
            desc: t('shared.plans.pro.desc'),
            features: [t('shared.features.f6'), t('shared.features.f7'), t('shared.features.f8'), t('shared.features.f9'), t('shared.features.f10'), t('shared.features.f11')],
            highlight: true
        },
        {
            name: t('shared.plans.business.name'),
            price: "24.99",
            desc: t('shared.plans.business.desc'),
            features: [t('shared.features.f12'), t('shared.features.f13'), t('shared.features.f14'), t('shared.features.f15'), t('shared.features.f16')],
            highlight: false
        }
    ]
});

export default function Pricing() {
    const { t } = useLanguage();
    const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

    return (
        <section className="py-24 bg-[var(--color-bg-dark)] text-center relative">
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
                            onClick={() => setBilling('monthly')}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all relative z-10 ${billing === 'monthly' ? 'text-white' : 'text-[var(--color-text-muted)]'}`}
                        >
                            {t('shared.monthly')}
                        </button>
                        <button
                            onClick={() => setBilling('yearly')}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all relative z-10 ${billing === 'yearly' ? 'text-white' : 'text-[var(--color-text-muted)]'}`}
                        >
                            {t('shared.yearly')} <span className="text-[var(--color-brand-red)] text-xs ml-1">-20%</span>
                        </button>
                        <div
                            className={`absolute top-1 bottom-1 w-1/2 bg-[var(--color-bg-card)] rounded-full shadow-lg transition-transform duration-300 ${billing === 'monthly' ? 'left-1 translate-x-0' : 'left-0 translate-x-[96%]'}`}
                        ></div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <AnimatePresence mode="wait">
                        {plans(t)[billing].map((plan: Plan, i: number) => (
                            <motion.div
                                key={`${billing}-${i}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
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
                                    {plan.features.map((feat, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-sm">
                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-[var(--color-brand-red)]/20 text-[var(--color-brand-red)]' : 'bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)]'}`}>
                                                <Check size={12} />
                                            </div>
                                            {feat}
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
    );
}
