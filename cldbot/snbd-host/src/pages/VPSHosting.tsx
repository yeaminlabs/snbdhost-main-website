import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Globe, Cpu, HardDrive, Zap, Check, ChevronRight, Monitor, Database, Activity } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function VPSHosting() {
    const { t } = useLanguage();
    const [selectedRegion, setSelectedRegion] = useState('sf');
    const [selectedOS, setSelectedOS] = useState('ubuntu');
    const [selectedPlan, setSelectedPlan] = useState('basic-1');
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'hourly'>('monthly');

    const regions = [
        { id: 'ny', flag: '🇺🇸' },
        { id: 'sf', flag: '🇺🇸' },
        { id: 'ams', flag: '🇳🇱' },
        { id: 'sg', flag: '🇸🇬' },
        { id: 'lon', flag: '🇬🇧' },
        { id: 'fra', flag: '🇩🇪' },
        { id: 'tor', flag: '🇨🇦' },
        { id: 'blr', flag: '🇮🇳' },
        { id: 'syd', flag: '🇦🇺' },
    ];

    const osImages = [
        { id: 'ubuntu', name: 'Ubuntu', version: '24.04 (LTS) x64', icon: <Monitor size={24} /> },
        { id: 'fedora', name: 'Fedora', version: '40 x64', icon: <Monitor size={24} /> },
        { id: 'debian', name: 'Debian', version: '12 x64', icon: <Monitor size={24} /> },
        { id: 'centos', name: 'CentOS', version: 'Stream 9 x64', icon: <Monitor size={24} /> },
        { id: 'almalinux', name: 'AlmaLinux', version: '9.4 x64', icon: <Monitor size={24} /> },
        { id: 'rocky', name: 'Rocky Linux', version: '9.4 x64', icon: <Monitor size={24} /> },
    ];

    const plans = [
        { id: 'basic-1', cpu: 1, ram: '1 GB', ssd: '35 GB', bw: '1000 GB', price: 8 },
        { id: 'basic-2', cpu: 1, ram: '2 GB', ssd: '70 GB', bw: '2 TB', price: 16 },
        { id: 'basic-3', cpu: 2, ram: '2 GB', ssd: '90 GB', bw: '3 TB', price: 24 },
        { id: 'basic-4', cpu: 2, ram: '4 GB', ssd: '120 GB', bw: '4 TB', price: 32 },
        { id: 'basic-5', cpu: 4, ram: '8 GB', ssd: '160 GB', bw: '5 TB', price: 48 },
        { id: 'basic-6', cpu: 8, ram: '8 GB', ssd: '240 GB', bw: '6 TB', price: 64 },
    ];

    return (
        <div className="bg-[var(--color-bg-dark)] min-h-screen pt-32 overflow-hidden relative">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--color-brand-red)] opacity-[0.05] blur-[150px] rounded-full"></div>
            </div>

            <div className="container relative z-10 mx-auto px-6 pb-20">
                {/* Hero */}
                <div className="mb-24 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl mb-6"
                    >
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-brand-highlight)] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-brand-highlight)] shadow-[0_0_10px_var(--color-brand-highlight)]"></span>
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70">{t('vps.hero_badge')}</span>
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] uppercase mb-6">
                        {t('vps.hero_title_1')} <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-red)] via-[#FF4D4D] to-orange-500">{t('vps.hero_title_2')}</span> <br />
                        {t('vps.hero_title_3')}
                    </h1>
                    <p className="text-lg text-white/50 max-w-xl font-medium leading-relaxed">
                        {t('vps.hero_subtitle')}
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-12">
                        {/* Step 1: Regions */}
                        <section>
                            <h2 className="text-xl font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-[var(--color-brand-red)] flex items-center justify-center text-sm">1</span>
                                {t('vps.step_region')}
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {regions.map((region) => (
                                    <button
                                        key={region.id}
                                        onClick={() => setSelectedRegion(region.id)}
                                        className={`p-4 rounded-2xl border transition-all flex items-center gap-4 ${selectedRegion === region.id
                                            ? 'bg-[var(--color-brand-red)]/10 border-[var(--color-brand-red)] text-white shadow-[0_0_20px_rgba(193,0,0,0.2)]'
                                            : 'bg-white/[0.02] border-white/5 text-white/40 hover:border-white/20'
                                            }`}
                                    >
                                        <span className="text-2xl">{region.flag}</span>
                                        <span className="font-bold text-sm uppercase tracking-tight">{t(`vps.regions.${region.id}`)}</span>
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Step 2: OS Image */}
                        <section>
                            <h2 className="text-xl font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-[var(--color-brand-red)] flex items-center justify-center text-sm">2</span>
                                {t('vps.step_image')}
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {osImages.map((os) => (
                                    <button
                                        key={os.id}
                                        onClick={() => setSelectedOS(os.id)}
                                        className={`p-6 rounded-2xl border transition-all text-left space-y-3 ${selectedOS === os.id
                                            ? 'bg-[var(--color-brand-red)]/10 border-[var(--color-brand-red)] shadow-[0_0_20px_rgba(193,0,0,0.2)]'
                                            : 'bg-white/[0.02] border-white/5 hover:border-white/20'
                                            }`}
                                    >
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedOS === os.id ? 'bg-[var(--color-brand-red)] text-white' : 'bg-white/5 text-white/20'}`}>
                                            {os.icon}
                                        </div>
                                        <div>
                                            <div className={`font-black uppercase tracking-tight ${selectedOS === os.id ? 'text-white' : 'text-white/40'}`}>{os.name}</div>
                                            <div className="text-[10px] text-white/20 font-mono tracking-widest">{os.version}</div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Step 3: Size */}
                        <section>
                            <h2 className="text-xl font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-[var(--color-brand-red)] flex items-center justify-center text-sm">3</span>
                                {t('vps.step_size')}
                            </h2>

                            <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden p-1 mb-8 flex">
                                <button className="flex-1 py-3 px-6 rounded-2xl bg-[var(--color-brand-red)] text-white font-black uppercase text-xs tracking-widest shadow-xl">
                                    {t('vps.plans.basic')}
                                </button>
                                <button className="flex-1 py-3 px-6 rounded-2xl text-white/30 font-black uppercase text-xs tracking-widest hover:text-white transition-colors">
                                    {t('vps.plans.general')}
                                </button>
                                <button className="flex-1 py-3 px-6 rounded-2xl text-white/30 font-black uppercase text-xs tracking-widest hover:text-white transition-colors">
                                    {t('vps.plans.cpu')}
                                </button>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                {plans.map((plan) => (
                                    <button
                                        key={plan.id}
                                        onClick={() => setSelectedPlan(plan.id)}
                                        className={`p-8 rounded-3xl border transition-all text-left group relative overflow-hidden ${selectedPlan === plan.id
                                            ? 'bg-[var(--color-brand-red)]/10 border-[var(--color-brand-red)] shadow-[0_0_30px_rgba(193,0,0,0.1)]'
                                            : 'bg-white/[0.02] border-white/5 hover:border-white/10'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start relative z-10">
                                            <div>
                                                <div className="text-3xl font-black text-white mb-6">
                                                    ৳{plan.price * 115}
                                                    <span className="text-sm text-white/30 ml-1 font-medium">/{t('vps.monthly')}</span>
                                                </div>
                                                <div className="space-y-4">
                                                    <div className="flex items-center gap-3 text-xs font-bold text-white/60">
                                                        <Cpu size={14} className="text-[var(--color-brand-red)]" />
                                                        {plan.cpu} vCPU Core
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs font-bold text-white/60">
                                                        <Database size={14} className="text-[var(--color-brand-red)]" />
                                                        {plan.ram} Memory
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs font-bold text-white/60">
                                                        <HardDrive size={14} className="text-[var(--color-brand-red)]" />
                                                        {plan.ssd} NVMe Storage
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs font-bold text-white/60">
                                                        <Globe size={14} className="text-[var(--color-brand-red)]" />
                                                        {plan.bw} Global BW
                                                    </div>
                                                </div>
                                            </div>
                                            {selectedPlan === plan.id && (
                                                <div className="w-6 h-6 rounded-full bg-[var(--color-brand-red)] flex items-center justify-center">
                                                    <Check size={14} className="text-white" />
                                                </div>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-40 space-y-6">
                            <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-white/[0.08] to-transparent border border-white/10 backdrop-blur-3xl shadow-2xl">
                                <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-8">{t('vps.deploy_btn')}</h3>

                                <div className="space-y-6 mb-10">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-white/30 font-bold uppercase tracking-widest text-[10px]">Region</span>
                                        <span className="text-white font-black">{t(`vps.regions.${selectedRegion}`)}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-white/30 font-bold uppercase tracking-widest text-[10px]">OS Image</span>
                                        <span className="text-white font-black">{osImages.find(os => os.id === selectedOS)?.name}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-white/30 font-bold uppercase tracking-widest text-[10px]">Resources</span>
                                        <span className="text-white font-black">{plans.find(p => p.id === selectedPlan)?.cpu} vCPU / {plans.find(p => p.id === selectedPlan)?.ram}</span>
                                    </div>
                                    <div className="pt-6 border-t border-white/5">
                                        <div className="flex justify-between items-end">
                                            <span className="text-white/30 font-bold uppercase tracking-widest text-[10px]">Total Price</span>
                                            <div className="text-right">
                                                <div className="text-xl font-black text-white">৳{plans.find(p => p.id === selectedPlan)!.price * 115}/mo</div>
                                                <div className="text-[10px] text-white/30 font-black">৳{(plans.find(p => p.id === selectedPlan)!.price * 115 / 720).toFixed(2)}/hr</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button className="w-full bg-[var(--color-brand-red)] hover:bg-[#a00000] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-[0_0_30px_rgba(193,0,0,0.3)] hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3">
                                    {t('vps.deploy_btn')}
                                    <Zap size={16} fill="white" />
                                </button>
                            </div>

                            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 shrink-0">
                                    <Activity size={20} />
                                </div>
                                <div>
                                    <div className="text-xs font-black text-white uppercase tracking-widest mb-1">Instant Setup</div>
                                    <p className="text-[10px] text-white/30 leading-relaxed font-medium">Your VPS will be provisioned and ready to use in under 60 seconds.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
