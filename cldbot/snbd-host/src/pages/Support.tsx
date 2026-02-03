import { motion } from 'framer-motion';
import { Search, BookOpen, MessageCircle, Ticket, Phone, ChevronDown, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Support() {
    const { t } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');
    const [openFaq, setOpenFaq] = useState<string | null>(null);

    const toggleFaq = (id: string) => {
        setOpenFaq(openFaq === id ? null : id);
    };

    const channels = [
        {
            id: 'docs',
            icon: <BookOpen className="w-8 h-8 text-blue-400" />,
            title: t('support.channels.docs_title'),
            desc: t('support.channels.docs_desc'),
            link: '#',
            color: 'bg-blue-500/10 border-blue-500/20 hover:border-blue-500/50'
        },
        {
            id: 'chat',
            icon: <MessageCircle className="w-8 h-8 text-green-400" />,
            title: t('support.channels.chat_title'),
            desc: t('support.channels.chat_desc'),
            link: '#',
            color: 'bg-green-500/10 border-green-500/20 hover:border-green-500/50'
        },
        {
            id: 'ticket',
            icon: <Ticket className="w-8 h-8 text-[var(--color-brand-red)]" />,
            title: t('support.channels.ticket_title'),
            desc: t('support.channels.ticket_desc'),
            link: '#',
            color: 'bg-[var(--color-brand-red)]/10 border-[var(--color-brand-red)]/20 hover:border-[var(--color-brand-red)]/50'
        },
        {
            id: 'call',
            icon: <Phone className="w-8 h-8 text-purple-400" />,
            title: t('support.channels.call_title'),
            desc: t('support.channels.call_desc'),
            link: '#',
            color: 'bg-purple-500/10 border-purple-500/20 hover:border-purple-500/50'
        }
    ];

    const faqs = [
        { id: 'q1', q: t('support.faq.q1'), a: t('support.faq.a1') },
        { id: 'q2', q: t('support.faq.q2'), a: t('support.faq.a2') },
        { id: 'q3', q: t('support.faq.q3'), a: t('support.faq.a3') },
    ];

    return (
        <div className="bg-[var(--color-bg-dark)] min-h-screen pt-32 pb-20 overflow-hidden relative">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500 opacity-[0.03] blur-[150px] rounded-full"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[var(--color-brand-red)] opacity-[0.03] blur-[150px] rounded-full"></div>
            </div>

            <div className="container relative z-10 mx-auto px-6">

                {/* Hero Section */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6"
                    >
                        {t('support.hero_title')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-white/50 font-medium mb-10"
                    >
                        {t('support.hero_subtitle')}
                    </motion.p>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="relative max-w-xl mx-auto group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-20 blur group-hover:opacity-30 transition duration-500"></div>
                        <div className="relative flex items-center bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 shadow-2xl">
                            <Search className="w-5 h-5 text-white/30 mr-4" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('support.search_placeholder')}
                                className="bg-transparent text-white w-full focus:outline-none font-medium placeholder:text-white/20"
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Support Channels Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
                    {channels.map((channel, i) => (
                        <motion.a
                            href={channel.link}
                            key={channel.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 + 0.3 }}
                            className={`p-8 rounded-3xl border backdrop-blur-sm transition-all group ${channel.color}`}
                        >
                            <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                                {channel.icon}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{channel.title}</h3>
                            <p className="text-sm text-white/50 font-medium leading-relaxed">
                                {channel.desc}
                            </p>
                        </motion.a>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto mb-32">
                    <h2 className="text-3xl font-black text-white text-center mb-12 tracking-tight">{t('support.faq.title')}</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={faq.id}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="border border-white/5 rounded-2xl bg-white/[0.02] overflow-hidden"
                            >
                                <button
                                    onClick={() => toggleFaq(faq.id)}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
                                >
                                    <span className="font-bold text-white">{faq.q}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-white/30 transition-transform duration-300 ${openFaq === faq.id ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <div
                                    className={`px-6 text-white/50 text-sm leading-relaxed overflow-hidden transition-all duration-300 ${openFaq === faq.id ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                                >
                                    {faq.a}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Contact Footer */}
                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    <div className="p-8 rounded-3xl bg-[#0F0F0F] border border-white/5 flex items-center gap-6">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/50">
                            <Mail size={24} />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-white/30 uppercase tracking-widest mb-1">{t('support.contact.email')}</div>
                            <div className="text-white font-medium">support@snbdhost.com</div>
                        </div>
                    </div>
                    <div className="p-8 rounded-3xl bg-[#0F0F0F] border border-white/5 flex items-center gap-6">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/50">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-white/30 uppercase tracking-widest mb-1">{t('support.contact.office')}</div>
                            <div className="text-white font-medium">Dhaka, Bangladesh</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
