import { Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlanFinderProps {
    onStartQuiz: () => void;
}

export default function PlanFinder({ onStartQuiz }: PlanFinderProps) {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-dark)] to-[#0f0505] -z-10"></div>

            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto bg-[var(--color-bg-card)] border border-[var(--color-border)] p-12 rounded-3xl relative overflow-hidden"
                >
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand-red)] opacity-5 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 opacity-5 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2"></div>

                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-16 h-16 bg-[var(--color-brand-red)]/10 text-[var(--color-brand-red)] rounded-2xl flex items-center justify-center mb-6 animate-pulse-glow">
                            <Zap className="w-8 h-8" />
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Not Sure What to Choose?</h2>
                        <p className="text-xl text-[var(--color-text-secondary)] mb-8 max-w-xl">
                            Don't guess. Answer 7 quick questions and our AI recommendation engine will find the perfect hosting environment for you.
                        </p>

                        <button
                            onClick={onStartQuiz}
                            className="btn btn-primary text-xl px-10 py-5 rounded-full shadow-[0_0_40px_-5px_var(--color-brand-red-glow)] hover:shadow-[0_0_60px_-5px_var(--color-brand-red-glow)] transition-all transform hover:-translate-y-1"
                        >
                            Start Smart Quiz
                        </button>

                        <p className="mt-6 text-sm text-[var(--color-text-muted)] flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span> Takes number under 60 seconds
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
