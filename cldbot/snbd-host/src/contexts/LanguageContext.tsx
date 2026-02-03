import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import translations from '../i18n/translations.json';
import { translateWithAI } from '../services/aiTranslationService';
import { useCMS } from './CMSContext';

type Language = 'en' | 'bn';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [dynamicTranslations, setDynamicTranslations] = useState<Record<string, string>>({});
    const { content: cmsContent } = useCMS();

    // Detect language from URL
    const getLangFromPath = (path: string): Language => {
        return path.startsWith('/bn') ? 'bn' : 'en';
    };

    const [language, setLanguageState] = useState<Language>(getLangFromPath(location.pathname));

    useEffect(() => {
        const lang = getLangFromPath(location.pathname);
        if (lang !== language) {
            setLanguageState(lang);
        }

        // Sync font family via class
        document.documentElement.classList.remove('lang-en', 'lang-bn');
        document.documentElement.classList.add(`lang-${lang}`);
    }, [location.pathname, language]);

    const setLanguage = (lang: Language) => {
        if (lang === language) return;

        let newPath = location.pathname;
        if (lang === 'bn') {
            if (!newPath.startsWith('/bn')) {
                newPath = `/bn${newPath === '/' ? '' : newPath}`;
            }
        } else {
            if (newPath.startsWith('/bn')) {
                newPath = newPath.replace(/^\/bn/, '') || '/';
            }
        }

        navigate(newPath);
    };

    const t = (path: string): string => {
        // 1. Check CMS Overrides (Admin Panel)
        // If we have a custom value in the DB for this key, use it.
        // Note: Currently CMS content is unified (doesn't strictly split en/bn yet),
        // but typically you'd want language-specific keys or content. 
        // For now, if the key exists in CMS, it wins.
        if (cmsContent[path]) {
            return cmsContent[path];
        }

        // 2. Check dynamic AI translations
        if (language === 'bn' && dynamicTranslations[path]) {
            return dynamicTranslations[path];
        }

        const keys = path.split('.');
        let result: any = (translations as any)[language];

        for (const key of keys) {
            if (result && result[key]) {
                result = result[key];
            } else {
                // If missing in Bengali, try English fallback or trigger AI
                if (language === 'bn') {
                    // Trigger AI translation if not already in progress
                    if (!dynamicTranslations[path]) {
                        requestAITranslation(path);
                    }

                    // Fallback to English while waiting
                    const enKeys = path.split('.');
                    let enResult: any = (translations as any)['en'];
                    for (const ek of enKeys) {
                        if (enResult && enResult[ek]) {
                            enResult = enResult[ek];
                        } else {
                            return path;
                        }
                    }
                    return typeof enResult === 'string' ? enResult : path;
                }
                return path;
            }
        }
        return typeof result === 'string' ? result : path;
    };

    const requestAITranslation = async (path: string) => {
        // Get English version to translate
        const keys = path.split('.');
        let enText: any = (translations as any)['en'];
        for (const key of keys) {
            if (enText && enText[key]) {
                enText = enText[key];
            } else {
                enText = null;
                break;
            }
        }

        if (typeof enText === 'string') {
            const translated = await translateWithAI(enText, "Bengali");
            setDynamicTranslations(prev => ({
                ...prev,
                [path]: translated
            }));
        }
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
