import React from 'react';
import { useTheme, FONT_OPTIONS } from '../contexts/ThemeContext';
import { Type, Check } from 'lucide-react';

export default function AdminTypography() {
    const { settings, updateSettings } = useTheme();

    const FontCard = ({ label, type, current }: { label: string, type: 'primaryFont' | 'secondaryFont' | 'monoFont', current: string }) => {
        const options = type === 'monoFont' ? FONT_OPTIONS.mono : FONT_OPTIONS.sans;

        return (
            <div className="bg-[#1a1a1a] border border-white/5 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                        <Type size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-white">{label}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {options.map((font) => (
                        <button
                            key={font.value}
                            onClick={() => updateSettings({ [type]: font.value })}
                            className={`relative p-4 rounded-lg border text-left transition-all ${current === font.value
                                    ? 'bg-blue-500/10 border-blue-500 text-white'
                                    : 'bg-black/20 border-white/5 text-white/60 hover:border-white/20'
                                }`}
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-sm">{font.name}</span>
                                {current === font.value && <Check size={16} className="text-blue-500" />}
                            </div>

                            {/* Preview Text */}
                            <div className="text-xl" style={{ fontFamily: font.value }}>
                                {type === 'monoFont' ? 'print("Hello World")' : 'The quick brown fox'}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-black text-white mb-2">Typography Settings</h1>
                <p className="text-white/50">Customize the global font styles for your website.</p>
            </div>

            <div className="grid gap-8 max-w-4xl">
                <FontCard
                    label="Primary Heading Font"
                    type="secondaryFont"
                    current={settings.secondaryFont}
                />

                <FontCard
                    label="Body Text Font"
                    type="primaryFont"
                    current={settings.primaryFont}
                />

                <FontCard
                    label="Code / Mono Font"
                    type="monoFont"
                    current={settings.monoFont}
                />
            </div>

            {/* Live Preview Section */}
            <div className="mt-12 pt-8 border-t border-white/10">
                <h2 className="text-xl font-bold text-white mb-6">Live Preview</h2>

                <div className="bg-[#050505] border border-white/10 rounded-2xl p-8 space-y-8">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-4" style={{ fontFamily: settings.secondaryFont }}>
                            Designing the Future
                        </h1>
                        <p className="text-lg text-white/60 max-w-2xl leading-relaxed" style={{ fontFamily: settings.primaryFont }}>
                            Experience specific hosting solutions tailored for your needs.
                            Our infrastructure is built on <span className="text-white font-bold">AMD EPYC™</span> processors
                            and pure <span className="text-white font-bold">NVMe Gen5</span> storage.
                        </p>
                    </div>

                    <div className="bg-[#111] rounded-lg p-6 border border-white/5" style={{ fontFamily: settings.monoFont }}>
                        <div className="text-blue-400">npm <span className="text-white">install</span> snbd-host</div>
                        <div className="text-green-500 mt-2">✓ Installed successfully in 1.2s</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
