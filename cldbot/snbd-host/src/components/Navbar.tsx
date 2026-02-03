import { Menu, X, ChevronRight, Globe, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useLanguage } from '../contexts/LanguageContext';
import Magnet from './ui/react-bits/Magnet';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { language, setLanguage, t } = useLanguage();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="fixed top-0 w-full z-50">
            {/* Top Announcement Bar */}
            <div className="bg-[var(--color-brand-red)] text-white py-2 text-center text-xs md:text-sm font-medium px-4">
                <span className="inline-flex items-center gap-2">
                    {t('announcement')}
                </span>
            </div>

            <nav className={`transition-all duration-300 ${scrolled ? 'bg-[var(--color-bg-dark)]/80 backdrop-blur-lg border-b border-[var(--color-border)]' : 'bg-transparent border-b border-[var(--color-border)]/10'
                }`}>
                <div className="container mx-auto h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2 group cursor-pointer shrink-0">
                        <img
                            src={logo}
                            alt="SNBD HOST Logo"
                            className="h-12 w-auto brightness-0 invert"
                        />
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden xl:flex items-center gap-6">
                        {/* Hosting Dropdown */}
                        <div
                            className="relative group/menu cursor-pointer"
                            onMouseEnter={() => document.getElementById('hosting-dropdown')?.classList.remove('hidden')}
                            onMouseLeave={() => document.getElementById('hosting-dropdown')?.classList.add('hidden')}
                        >
                            <button className="flex items-center gap-1 text-sm font-medium text-[var(--color-text-secondary)] hover:text-white transition-colors py-8">
                                {t('nav.hosting')} <ChevronRight className="w-4 h-4 rotate-90 transition-transform group-hover/menu:-rotate-90" />
                            </button>
                            <div
                                id="hosting-dropdown"
                                className="hidden absolute top-16 left-0 w-64 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-4 shadow-xl z-50 animate-slide-up"
                            >
                                <Link to={language === 'bn' ? '/bn/shared-hosting' : '/shared-hosting'} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group/item">
                                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover/item:bg-blue-500 group-hover/item:text-white transition-colors">
                                        <Globe size={16} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-white">{t('nav.shared')}</div>
                                        <div className="text-xs text-[var(--color-text-muted)]">Affordable & Fast</div>
                                    </div>
                                </Link>
                                <Link to={language === 'bn' ? '/bn/n8n-hosting' : '/n8n-hosting'} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group/item mt-2">
                                    <div className="w-8 h-8 rounded-lg bg-[var(--color-brand-red-dim)] flex items-center justify-center text-[var(--color-brand-red)] group-hover/item:bg-[var(--color-brand-red)] group-hover/item:text-white transition-colors">
                                        <Zap size={16} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-white">{t('nav.n8n')}</div>
                                        <div className="text-xs text-[var(--color-text-muted)]">Automation Power</div>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        <Link to={language === 'bn' ? '/bn/domain' : '/domain'} className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-white transition-colors">{t('nav.domain')}</Link>
                        <div
                            className="relative group/menu cursor-pointer"
                            onMouseEnter={() => document.getElementById('servers-dropdown')?.classList.remove('hidden')}
                            onMouseLeave={() => document.getElementById('servers-dropdown')?.classList.add('hidden')}
                        >
                            <button className="flex items-center gap-1 text-sm font-medium text-[var(--color-text-secondary)] hover:text-white transition-colors py-8">
                                {t('nav.servers')} <ChevronRight className="w-4 h-4 rotate-90 transition-transform group-hover/menu:-rotate-90" />
                            </button>
                            <div
                                id="servers-dropdown"
                                className="hidden absolute top-16 left-0 w-64 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl p-4 shadow-xl z-50 animate-slide-up"
                            >
                                <Link to={language === 'bn' ? '/bn/vps' : '/vps'} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group/item">
                                    <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover/item:bg-orange-500 group-hover/item:text-white transition-colors">
                                        <Zap size={16} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-white">{t('nav.vps')}</div>
                                        <div className="text-xs text-[var(--color-text-muted)]">Scale without limits</div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                        <Link to={language === 'bn' ? '/bn' : '/'} className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-white transition-colors">{t('nav.blog')}</Link>
                        <Link to={language === 'bn' ? '/bn/support' : '/support'} className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-white transition-colors">{t('nav.support')}</Link>
                        <Link to={language === 'bn' ? '/bn' : '/'} className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-white transition-colors">{t('nav.contact')}</Link>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <div className="flex items-center bg-white/5 rounded-lg p-1 border border-white/10 mr-2">
                            <button
                                onClick={() => setLanguage('en')}
                                className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-md transition-all ${language === 'en' ? 'bg-[var(--color-brand-red)] text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => setLanguage('bn')}
                                className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-md transition-all ${language === 'bn' ? 'bg-[var(--color-brand-red)] text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                            >
                                BN
                            </button>
                        </div>
                        <Magnet padding={20}>
                            <button className="btn btn-primary text-sm px-6 py-2.5 rounded-lg font-bold">
                                {t('nav.dashboard')}
                            </button>
                        </Magnet>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="xl:hidden p-2 text-[var(--color-text-secondary)] hover:text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {isOpen && (
                    <div className="xl:hidden absolute top-auto left-0 w-full bg-[var(--color-bg-dark)] border-b border-[var(--color-border)] p-6 flex flex-col gap-6 shadow-2xl">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-white/40 uppercase tracking-widest">Language</span>
                            <div className="flex items-center bg-white/5 rounded-lg p-1 border border-white/10">
                                <button
                                    onClick={() => setLanguage('en')}
                                    className={`px-4 py-2 text-xs font-black rounded-md ${language === 'en' ? 'bg-[var(--color-brand-red)] text-white' : 'text-white/40'}`}
                                >
                                    English
                                </button>
                                <button
                                    onClick={() => setLanguage('bn')}
                                    className={`px-4 py-2 text-xs font-black rounded-md ${language === 'bn' ? 'bg-[var(--color-brand-red)] text-white' : 'text-white/40'}`}
                                >
                                    বাংলা
                                </button>
                            </div>
                        </div>
                        <Link to={language === 'bn' ? '/bn/shared-hosting' : '/shared-hosting'} className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>{t('nav.shared')}</Link>
                        <Link to={language === 'bn' ? '/bn/n8n-hosting' : '/n8n-hosting'} className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>{t('nav.n8n')}</Link>
                        <Link to={language === 'bn' ? '/bn/domain' : '/domain'} className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>{t('nav.domain')}</Link>
                        <Link to={language === 'bn' ? '/bn' : '/'} className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>{t('nav.servers')}</Link>
                        <Link to={language === 'bn' ? '/bn' : '/'} className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>{t('nav.blog')}</Link>
                        <Link to={language === 'bn' ? '/bn' : '/'} className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>{t('nav.support')}</Link>
                        <Link to={language === 'bn' ? '/bn' : '/'} className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>{t('nav.contact')}</Link>
                        <div className="h-px bg-[var(--color-border)] my-2"></div>
                        <button className="btn btn-primary w-full justify-center">{t('nav.dashboard')}</button>
                    </div>
                )}
            </nav>
        </header>
    );
}
