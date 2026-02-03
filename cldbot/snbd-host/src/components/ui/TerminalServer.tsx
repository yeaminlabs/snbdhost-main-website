import { motion } from 'framer-motion';
import { Terminal, Server, CheckCircle, Activity, Shield, Cpu, Zap, Globe } from 'lucide-react';
import DecryptedText from './react-bits/DecryptedText';

export default function TerminalServer() {
    return (
        <div className="relative w-full max-w-4xl mx-auto h-[500px] perspective-1000 mt-12 group">
            <motion.div
                initial={{ rotateX: 20, opacity: 0, y: 50 }}
                animate={{ rotateX: 5, opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative w-full h-full transform-style-3d transition-transform duration-700 group-hover:rotate-x-0"
            >
                {/* --- SERVER BACKDROP (The stylized hardware) --- */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-[#0f0f11] rounded-3xl border border-white/10 shadow-2xl overflow-hidden transform-style-3d -translate-z-20">
                    {/* Ambient Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-[var(--color-brand-red)]/10 blur-[100px] rounded-full"></div>

                    {/* Horizontal Server Racks */}
                    <div className="absolute inset-0 flex flex-col justify-center px-8 gap-6 opacity-30">
                        {[0, 1, 2, 3].map((i) => (
                            <div key={i} className="h-12 border-b border-white/5 flex items-center justify-between">
                                <div className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                                </div>
                                <div className="h-1 w-full mx-4 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        animate={{ x: ["-100%", "100%"] }}
                                        transition={{ duration: 3 + i, repeat: Infinity, ease: "linear" }}
                                        className="h-full w-1/3 bg-white/10 blur-sm"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="absolute inset-0 flex items-center justify-center transform-style-3d translate-z-20">
                    <div className="w-full max-w-3xl bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 rounded-xl shadow-[0_0_100px_rgba(0,0,0,0.6)] overflow-hidden">
                        {/* Terminal Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                            </div>
                            <div className="text-xs font-mono text-white/40 flex items-center gap-2">
                                <Terminal size={12} />
                                root@snbd-host:~
                            </div>
                            <div className="w-12"></div> {/* Spacer for balance */}
                        </div>

                        {/* Terminal Content */}
                        <div className="p-6 font-mono text-sm md:text-base h-80 overflow-hidden relative">
                            {/* Scan line effect */}
                            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none"></div>

                            <div className="space-y-4 relative z-0">
                                <div className="flex gap-2 text-green-400">
                                    <span>➜</span>
                                    <span>~</span>
                                    <span className="text-white">init_system --turbo</span>
                                </div>

                                <div className="space-y-1 pl-4 text-white/70">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle size={14} className="text-green-500" />
                                        <span>initializing core modules...</span>
                                        <span className="text-green-500 font-bold">DONE</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Activity size={14} className="text-blue-500" />
                                        <span>allocating high-frequency resources...</span>
                                        <span className="text-green-500 font-bold">100%</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Shield size={14} className="text-[var(--color-brand-red)]" />
                                        <span>firewall active protection...</span>
                                        <span className="text-green-500 font-bold">SECURE</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Cpu size={14} className="text-purple-500" />
                                        <span>optimizing NVMe I/O operations...</span>
                                        <span className="text-green-500 font-bold">OPTIMIZED</span>
                                    </div>
                                </div>

                                <div className="flex gap-2 text-green-400 pt-4">
                                    <span>➜</span>
                                    <span>~</span>
                                    <span className="text-white">deploy_stack --region=bd-dhaka</span>
                                </div>

                                <div className="space-y-1 pl-4 text-white/70">
                                    <div className="flex items-center gap-3">
                                        <Globe size={14} className="text-cyan-500" />
                                        <span>routing via BDIX global exchange...</span>
                                    </div>
                                    <div className="text-[var(--color-brand-red)] animate-pulse">
                                        &gt; Establishing connection to localhost:3000...
                                    </div>
                                </div>

                                <motion.div
                                    className="pt-4 text-green-500 font-bold"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: [0, 1, 0] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                >
                                    _
                                </motion.div>
                            </div>
                        </div>

                        {/* Status Footer */}
                        <div className="border-t border-white/10 bg-white/5 p-2 flex items-center justify-between text-[10px] uppercase font-bold text-white/50 tracking-widest">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                System Online
                            </div>
                            <div>
                                V 2.4.0
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- FLOATING ELEMENTS --- */}
                <motion.div
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-10 -right-10 p-4 bg-black/80 border border-white/10 rounded-2xl backdrop-blur-md shadow-xl z-30"
                >
                    <div className="flex items-center gap-3">
                        <Zap className="text-[var(--color-brand-red)]" />
                        <div>
                            <div className="text-xs text-white/50 uppercase font-bold">Latency</div>
                            <div className="text-xl font-bold text-white">1 ms</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-5 -left-10 p-4 bg-black/80 border border-white/10 rounded-2xl backdrop-blur-md shadow-xl z-30"
                >
                    <div className="flex items-center gap-3">
                        <Activity className="text-blue-500" />
                        <div>
                            <div className="text-xs text-white/50 uppercase font-bold">Uptime</div>
                            <div className="text-xl font-bold text-white">99.99%</div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}
