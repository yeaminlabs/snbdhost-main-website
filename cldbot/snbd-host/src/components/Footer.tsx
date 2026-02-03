import { Facebook, Twitter, Github, Send } from 'lucide-react';
import logo from '../assets/logo.png';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();
    return (
        <footer className="bg-[var(--color-bg-dark)] border-t border-[var(--color-border)] pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <img
                                src={logo}
                                alt="SNBD HOST Logo"
                                className="h-10 w-auto brightness-200"
                            />
                        </div>
                        <p className="text-[var(--color-text-secondary)] mb-6 text-sm">
                            {t('footer.desc')}
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-white hover:bg-[var(--color-bg-surface)] transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-white hover:bg-[var(--color-bg-surface)] transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-white hover:bg-[var(--color-bg-surface)] transition-colors">
                                <Github size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-white">{t('footer.product')}</h4>
                        <ul className="space-y-4 text-sm text-[var(--color-text-secondary)]">
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">Web Hosting</a></li>
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">VPS Hosting</a></li>
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">AI GPU Servers</a></li>
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">Dedicated Nodes</a></li>
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">BDIX Connectivity</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-white">{t('footer.company')}</h4>
                        <ul className="space-y-4 text-sm text-[var(--color-text-secondary)]">
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-[var(--color-brand-red)] transition-colors">Status Page</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-white">{t('footer.newsletter_title')}</h4>
                        <p className="text-[var(--color-text-secondary)] mb-4 text-sm">
                            {t('footer.newsletter_desc')}
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder={t('footer.email_placeholder')}
                                className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] text-white px-4 py-2 rounded-lg w-full focus:outline-none focus:border-[var(--color-brand-red)]"
                            />
                            <button className="btn btn-primary p-2 rounded-lg">
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-[var(--color-text-muted)]">
                    <p>{t('footer.copyright')}</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> {t('footer.status')}</span>
                    </div>
                </div>
            </div>
            <div className="bg-[var(--color-brand-red)] text-white text-center py-2 text-sm font-medium">
                {t('footer.cta_launch')} <a href="#" className="underline decoration-white/50 hover:decoration-white font-bold ml-1">{t('footer.cta_btn')}</a>
            </div>
        </footer>
    );
}
