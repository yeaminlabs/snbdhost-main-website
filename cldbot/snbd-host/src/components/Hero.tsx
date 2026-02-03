import { ArrowRight, CheckCircle, Server, Activity, Shield, Zap, Database } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import DecryptedText from './ui/react-bits/DecryptedText';
import Magnet from './ui/react-bits/Magnet';
import SplitText from './ui/react-bits/SplitText';
import Aurora from './ui/react-bits/Aurora';
import TerminalServer from './ui/TerminalServer';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="relative min-h-[calc(100vh-var(--header-height))] pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden bg-[#050505]">
            {/* Ambient Background Glows */}
            <div className="absolute inset-0 z-0">
                <Aurora
                    colorStops={["#230101", "#370101", "#cb0606"]}
                    amplitude={1.4}
                    blend={1}
                    className="absolute inset-0 opacity-50"
                />
            </div>

            <div className="container relative z-10 mx-auto px-6">
                <div className="flex flex-col items-center text-center max-w-5xl mx-auto space-y-12">

                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-inner shadow-white/5"
                    >
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-brand-highlight)] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-brand-highlight)] shadow-[0_0_10px_var(--color-brand-highlight)]"></span>
                        </div>
                        <DecryptedText
                            text={t('hero.badge')}
                            className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70"
                            speed={70}
                            maxIterations={20}
                            characters="ABCD1234!?"
                        />
                    </motion.div>

                    {/* Headings */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="space-y-6"
                    >
                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] uppercase">
                            {t('hero.title_1')} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-red)] via-[#FF4D4D] to-orange-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.15)]">{t('hero.title_2')}</span> <br />
                            {t('hero.title_3')}
                        </h1>

                        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-medium">
                            {t('hero.subtitle')}
                        </p>
                    </motion.div>

                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        <Magnet padding={50}>
                            <button className="group bg-[var(--color-brand-red)] hover:bg-[#a00000] text-white px-8 py-3.5 rounded-xl font-black uppercase tracking-tight transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 flex items-center gap-3 text-sm">
                                {t('hero.cta_start')}
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </Magnet>

                        <Magnet padding={30}>
                            <button className="px-8 py-3.5 rounded-xl border border-white/10 bg-white/5 text-white font-black uppercase tracking-tight hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 text-sm">
                                {t('hero.cta_plans')}
                            </button>
                        </Magnet>
                    </motion.div>

                    {/* Stats Row */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="flex flex-wrap justify-center gap-8 md:gap-16 pt-4 opacity-70"
                    >
                        <div className="text-center">
                            <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('hero.uptime')}</div>
                            <DecryptedText text="99.9%" className="text-lg font-black text-white" speed={100} maxIterations={15} />
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('hero.engine')}</div>
                            <DecryptedText text="Litespeed" className="text-lg font-black text-white" speed={80} maxIterations={20} />
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">{t('hero.network')}</div>
                            <DecryptedText text="10 Gbps" className="text-lg font-black text-white" speed={90} maxIterations={15} />
                        </div>
                    </motion.div>

                    {/* NEW HYBRID VISUAL */}
                    <TerminalServer />

                </div>
            </div>
        </section>
    );
}
