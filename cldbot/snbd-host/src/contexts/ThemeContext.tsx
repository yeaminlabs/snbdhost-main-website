import React, { createContext, useContext, useState, useEffect } from 'react';

// Curated list of fonts to offer
export const FONT_OPTIONS = {
    sans: [
        { name: 'Inter', value: 'Inter' },
        { name: 'Roboto', value: 'Roboto' },
        { name: 'Poppins', value: 'Poppins' },
        { name: 'Outfit', value: 'Outfit' },
        { name: 'Plus Jakarta Sans', value: 'Plus Jakarta Sans' },
        { name: 'Space Grotesk', value: 'Space Grotesk' },
    ],
    mono: [
        { name: 'JetBrains Mono', value: 'JetBrains Mono' },
        { name: 'Fira Code', value: 'Fira Code' },
        { name: 'Roboto Mono', value: 'Roboto Mono' },
    ]
};

interface ThemeSettings {
    primaryFont: string;
    secondaryFont: string; // Used for headings usually
    monoFont: string;
}

interface ThemeContextType {
    settings: ThemeSettings;
    updateSettings: (newSettings: Partial<ThemeSettings>) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const DEFAULT_SETTINGS: ThemeSettings = {
    primaryFont: 'Inter',
    secondaryFont: 'Inter',
    monoFont: 'JetBrains Mono',
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [settings, setSettings] = useState<ThemeSettings>(() => {
        const saved = localStorage.getItem('theme_settings');
        return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    });

    useEffect(() => {
        // 1. Generate Google Fonts URL
        // We only load the fonts that are currently selected to save bandwidth
        const fontsToLoad = new Set([settings.primaryFont, settings.secondaryFont, settings.monoFont]);

        // Always keep Hind Siliguri for Bengali
        const fontFamilies = [
            'Hind+Siliguri:wght@300;400;500;600;700'
        ];

        fontsToLoad.forEach(font => {
            // Replace spaces with + for URL
            const family = font.replace(/\s+/g, '+');
            fontFamilies.push(`${family}:wght@300;400;500;600;700;800`);
        });

        const linkId = 'dynamic-fonts';
        let link = document.getElementById(linkId) as HTMLLinkElement;

        if (!link) {
            link = document.createElement('link');
            link.id = linkId;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        }

        link.href = `https://fonts.googleapis.com/css2?family=${fontFamilies.join('&')}&display=swap`;

        // 2. Update CSS Variables
        const root = document.documentElement;
        root.style.setProperty('--font-primary', `'${settings.primaryFont}', sans-serif`);
        root.style.setProperty('--font-secondary', `'${settings.secondaryFont}', sans-serif`);
        root.style.setProperty('--font-mono', `'${settings.monoFont}', monospace`);

        // Persist
        localStorage.setItem('theme_settings', JSON.stringify(settings));

    }, [settings]);

    const updateSettings = (newSettings: Partial<ThemeSettings>) => {
        setSettings(prev => ({ ...prev, ...newSettings }));
    };

    return (
        <ThemeContext.Provider value={{ settings, updateSettings }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within a ThemeProvider');
    return context;
};
