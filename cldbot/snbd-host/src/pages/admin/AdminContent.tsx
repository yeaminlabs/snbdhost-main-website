import { useState, useEffect, useMemo } from 'react';
import { useCMS } from '../../contexts/CMSContext';
import { Save, Loader2, Type, Search, Trash2, RotateCcw, ChevronDown, ChevronRight } from 'lucide-react';
import translations from '../../i18n/translations.json';

// Helper to flatten nested object keys
const flattenKeys = (obj: any, prefix = '') => {
    return Object.keys(obj).reduce((acc: string[], k) => {
        const pre = prefix.length ? prefix + '.' : '';
        if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
            acc.push(...flattenKeys(obj[k], pre + k));
        } else {
            acc.push(pre + k);
        }
        return acc;
    }, []);
};

export default function AdminContent() {
    const { content, updateContent, deleteContent, loading } = useCMS();
    const [searchTerm, setSearchTerm] = useState('');
    const [localContent, setLocalContent] = useState<Record<string, string>>({});
    const [savingDetails, setSavingDetails] = useState<Record<string, boolean>>({});
    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

    // Get all keys from English translations as the "master" list
    const allKeys = useMemo(() => flattenKeys(translations.en), []);

    // Sync local state with global content when loaded
    useEffect(() => {
        const initialContent: Record<string, string> = {};

        allKeys.forEach(key => {
            const keys = key.split('.');
            let defaultValue = translations.en as any;
            for (const k of keys) {
                defaultValue = defaultValue[k];
            }
            initialContent[key] = content[key] || defaultValue;
        });

        setLocalContent(initialContent);
    }, [content, allKeys]);

    const handleSave = async (key: string) => {
        setSavingDetails(prev => ({ ...prev, [key]: true }));
        await updateContent(key, localContent[key]);
        setTimeout(() => {
            setSavingDetails(prev => ({ ...prev, [key]: false }));
        }, 500);
    };

    const handleDelete = async (key: string) => {
        if (!window.confirm('Are you sure you want to restore the default text? This will delete your custom override.')) return;

        setSavingDetails(prev => ({ ...prev, [key]: true }));
        await deleteContent(key);

        // Reset local value to default
        const keys = key.split('.');
        let defaultValue = translations.en as any;
        for (const k of keys) {
            defaultValue = defaultValue[k];
        }
        setLocalContent(prev => ({ ...prev, [key]: defaultValue }));

        setTimeout(() => {
            setSavingDetails(prev => ({ ...prev, [key]: false }));
        }, 500);
    };

    const handleChange = (key: string, value: string) => {
        setLocalContent(prev => ({ ...prev, [key]: value }));
    };

    const toggleSection = (section: string) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    // Group keys by section (e.g., 'hero', 'nav', 'footer')
    const groupedContent = useMemo(() => {
        const groups: Record<string, string[]> = {};

        allKeys.forEach(key => {
            // Filter by search term
            const value = localContent[key] || '';
            if (searchTerm && !key.toLowerCase().includes(searchTerm.toLowerCase()) && !value.toLowerCase().includes(searchTerm.toLowerCase())) {
                return;
            }

            const section = key.split('.')[0];
            if (!groups[section]) {
                groups[section] = [];
            }
            groups[section].push(key);
        });

        return groups;
    }, [allKeys, localContent, searchTerm]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="w-8 h-8 text-[var(--color-brand-red)] animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white p-8 ml-64">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight mb-2">Content Manager</h1>
                        <p className="text-white/40">Manage all text content across your website.</p>
                    </div>

                    <div className="relative w-full md:w-auto">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                            type="text"
                            placeholder="Search content..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                // Auto-expand all sections when searching
                                if (e.target.value) {
                                    const allSections = Object.keys(groupedContent).reduce((acc, key) => ({ ...acc, [key]: true }), {});
                                    setExpandedSections(allSections);
                                } else {
                                    setExpandedSections({});
                                }
                            }}
                            className="bg-[#0F0F0F] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[var(--color-brand-red)] w-full md:w-64 transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    {Object.keys(groupedContent).length === 0 ? (
                        <div className="text-center py-20 bg-[#0F0F0F] rounded-2xl border border-white/5">
                            <Type className="w-12 h-12 text-white/10 mx-auto mb-4" />
                            <p className="text-white/30 font-medium">No content found matching your search.</p>
                        </div>
                    ) : (
                        Object.entries(groupedContent).map(([section, keys]) => (
                            <div key={section} className="bg-[#0F0F0F] border border-white/5 rounded-2xl overflow-hidden transition-all duration-300">
                                <button
                                    onClick={() => toggleSection(section)}
                                    className="w-full flex items-center justify-between p-6 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-[var(--color-brand-red)]/10 flex items-center justify-center text-[var(--color-brand-red)]">
                                            {expandedSections[section] ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                                        </div>
                                        <h2 className="text-lg font-bold uppercase tracking-wide text-white/90">{section}</h2>
                                        <span className="bg-white/5 text-white/40 text-xs px-2 py-1 rounded-full font-mono">{keys.length} items</span>
                                    </div>

                                    {/* Unsaved Changes Indicator for Section */}
                                    {keys.some(k => localContent[k] !== content[k]) && (
                                        <span className="text-xs text-[var(--color-brand-red)] font-bold uppercase tracking-wider animate-pulse mr-4">
                                            Unsaved Changes
                                        </span>
                                    )}
                                </button>

                                {expandedSections[section] && (
                                    <div className="border-t border-white/5 divide-y divide-white/5">
                                        {keys.map((key) => {
                                            const isDirty = localContent[key] !== content[key];
                                            const isCustomized = content[key] !== undefined;

                                            return (
                                                <div key={key} className="p-6 hover:bg-white/[0.01] transition-colors group">
                                                    <div className="flex justify-between items-start mb-3">
                                                        <div className="flex flex-col gap-1">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-sm font-mono text-[var(--color-brand-red)] opacity-70">
                                                                    {key.replace(`${section}.`, '')}
                                                                </span>
                                                                {isCustomized && (
                                                                    <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider border border-blue-500/20">
                                                                        Customized
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                        {isDirty && (
                                                            <span className="text-xs text-[var(--color-brand-red)] font-bold uppercase tracking-wider animate-pulse">
                                                                Unsaved
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="space-y-4">
                                                        <textarea
                                                            value={localContent[key]}
                                                            onChange={(e) => handleChange(key, e.target.value)}
                                                            className="w-full bg-[#050505] border border-white/10 rounded-xl p-4 text-white/80 focus:outline-none focus:border-[var(--color-brand-red)]/50 transition-colors min-h-[80px] text-sm leading-relaxed"
                                                        />

                                                        <div className="flex justify-end gap-2">
                                                            {isCustomized && (
                                                                <button
                                                                    onClick={() => handleDelete(key)}
                                                                    disabled={savingDetails[key]}
                                                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-white/50 hover:bg-red-500/20 hover:text-red-400 font-bold text-xs uppercase tracking-wider transition-all"
                                                                    title="Restore Default"
                                                                >
                                                                    {savingDetails[key] ? <Loader2 className="w-3 h-3 animate-spin" /> : <RotateCcw className="w-3 h-3" />}
                                                                    Reset
                                                                </button>
                                                            )}

                                                            <button
                                                                onClick={() => handleSave(key)}
                                                                disabled={!isDirty || savingDetails[key]}
                                                                className="flex items-center gap-2 px-6 py-2 rounded-lg bg-[var(--color-brand-red)] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#a00000] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-red-900/20"
                                                            >
                                                                {savingDetails[key] ? (
                                                                    <>
                                                                        <Loader2 className="w-3 h-3 animate-spin" />
                                                                        Saving
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <Save className="w-3 h-3" />
                                                                        Save
                                                                    </>
                                                                )}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
