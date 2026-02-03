import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ChevronRight, Server, Zap, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface QuizProps {
    onClose: () => void;
}

export default function Quiz({ onClose }: QuizProps) {
    const { t } = useLanguage();

    const questions = useMemo(() => [
        {
            id: 1,
            text: t('quiz.questions.q1.text'),
            options: [
                { label: t('quiz.questions.q1.options.business'), icon: "🏢", value: "business" },
                { label: t('quiz.questions.q1.options.app'), icon: "🚀", value: "app" },
                { label: t('quiz.questions.q1.options.ai'), icon: "🤖", value: "ai" },
                { label: t('quiz.questions.q1.options.personal'), icon: "📝", value: "personal" }
            ]
        },
        {
            id: 2,
            text: t('quiz.questions.q2.text'),
            options: [
                { label: t('quiz.questions.q2.options.low'), value: "low" },
                { label: t('quiz.questions.q2.options.medium'), value: "medium" },
                { label: t('quiz.questions.q2.options.high'), value: "high" }
            ]
        },
        {
            id: 3,
            text: t('quiz.questions.q3.text'),
            options: [
                { label: t('quiz.questions.q3.options.budget'), value: "budget" },
                { label: t('quiz.questions.q3.options.value'), value: "value" },
                { label: t('quiz.questions.q3.options.performance'), value: "performance" }
            ]
        },
        {
            id: 4,
            text: t('quiz.questions.q4.text'),
            options: [
                { label: t('quiz.questions.q4.options.bd'), value: "bd" },
                { label: t('quiz.questions.q4.options.global'), value: "global" },
                { label: t('quiz.questions.q4.options.mixed'), value: "mixed" }
            ]
        },
        {
            id: 5,
            text: t('quiz.questions.q5.text'),
            options: [
                { label: t('quiz.questions.q5.options.speed'), value: "speed" },
                { label: t('quiz.questions.q5.options.support'), value: "support" },
                { label: t('quiz.questions.q5.options.price'), value: "price" }
            ]
        },
        {
            id: 6,
            text: t('quiz.questions.q6.text'),
            options: [
                { label: t('quiz.questions.q6.options.personal'), value: "personal" },
                { label: t('quiz.questions.q6.options.business'), value: "business" },
                { label: t('quiz.questions.q6.options.client'), value: "client" }
            ]
        },
        {
            id: 7,
            text: t('quiz.questions.q7.text'),
            options: [
                { label: t('quiz.questions.q7.options.new'), value: "new" },
                { label: t('quiz.questions.q7.options.migration'), value: "migration" }
            ]
        }
    ], [t]);

    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [isThinking, setIsThinking] = useState(false);
    const [showResult, setShowResult] = useState(false);

    const handleSelect = (value: string) => {
        setAnswers({ ...answers, [step]: value });
        if (step < questions.length - 1) {
            setTimeout(() => setStep(step + 1), 300);
        } else {
            setIsThinking(true);
            setTimeout(() => {
                setIsThinking(false);
                setShowResult(true);
            }, 2000);
        }
    };

    const currentQuestion = questions[step];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[var(--color-bg-card)] border border-[var(--color-border)] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 hover:bg-[var(--color-bg-surface)] rounded-full transition-colors z-10"
                >
                    <X size={20} />
                </button>

                <div className="p-8 md:p-12 min-h-[500px] flex flex-col">
                    {!showResult && !isThinking && (
                        <>
                            {/* Progress Bar */}
                            <div className="mb-8">
                                <div className="flex justify-between text-sm text-[var(--color-text-secondary)] mb-2">
                                    <span>{t('quiz.progress').replace('{current}', (step + 1).toString()).replace('{total}', questions.length.toString())}</span>
                                    <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
                                </div>
                                <div className="h-1 bg-[var(--color-bg-surface)] rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-[var(--color-brand-red)]"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </div>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-1"
                                >
                                    <h2 className="text-3xl font-bold mb-8">{currentQuestion.text}</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {currentQuestion.options.map((opt) => (
                                            <button
                                                key={opt.value}
                                                onClick={() => handleSelect(opt.value)}
                                                className={`p-6 rounded-xl border text-left transition-all hover:scale-[1.02] flex items-center gap-4 group ${answers[step] === opt.value
                                                    ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red-dim)]'
                                                    : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)] bg-[var(--color-bg-surface)]'
                                                    }`}
                                            >
                                                {/* @ts-ignore */}
                                                {opt.icon && <span className="text-2xl">{opt.icon}</span>}
                                                <span className={`font-medium ${answers[step] === opt.value ? 'text-[var(--color-brand-red)]' : 'group-hover:text-white'}`}>
                                                    {opt.label}
                                                </span>
                                                {answers[step] === opt.value && (
                                                    <Check className="ml-auto text-[var(--color-brand-red)]" size={20} />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </>
                    )}

                    {isThinking && (
                        <div className="flex-1 flex flex-col items-center justify-center text-center">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="w-16 h-16 border-4 border-[var(--color-brand-red-dim)] border-t-[var(--color-brand-red)] rounded-full mb-6"
                            />
                            <h3 className="text-xl font-medium">{t('quiz.thinking')}</h3>
                        </div>
                    )}

                    {showResult && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center"
                        >
                            <h2 className="text-3xl font-bold mb-2">{t('quiz.result_title')}</h2>
                            <p className="text-[var(--color-text-secondary)] mb-8">{t('quiz.result_subtitle')}</p>

                            <div className="bg-gradient-to-b from-[var(--color-bg-surface)] to-[var(--color-bg-card)] border border-[var(--color-brand-red)] p-8 rounded-2xl relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-brand-red)]"></div>
                                <div className="absolute top-4 right-4 bg-[var(--color-brand-red)] text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {t('quiz.match_badge')}
                                </div>

                                <div className="mb-6">
                                    <h3 className="text-2xl font-bold">NVMe High Performance</h3>
                                    <div className="text-sm text-[var(--color-text-secondary)]">{t('quiz.stats.ai_business')}</div>
                                </div>

                                <div className="flex justify-center items-baseline gap-1 mb-8">
                                    <span className="text-4xl font-bold">$12.99</span>
                                    <span className="text-[var(--color-text-secondary)]">/{t('pricing.monthly_label') || 'mo'}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-left text-sm mb-8 max-w-sm mx-auto">
                                    <div className="flex items-center gap-2">
                                        <Zap size={16} className="text-[var(--color-brand-red)]" /> 4 vCPU Cores
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Server size={16} className="text-[var(--color-brand-red)]" /> 8GB RAM
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Globe size={16} className="text-[var(--color-brand-red)]" /> NVMe Storage
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Check size={16} className="text-[var(--color-brand-red)]" /> Free Migration
                                    </div>
                                </div>

                                <button className="btn btn-primary w-full text-lg py-3 rounded-xl shadow-[0_0_30px_-5px_var(--color-brand-red-glow)]">
                                    {t('quiz.cta_launch')} <ChevronRight className="ml-2 w-5 h-5" />
                                </button>

                                <p className="mt-4 text-xs text-[var(--color-text-muted)]">{t('quiz.stats.guarantee')}</p>
                            </div>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
