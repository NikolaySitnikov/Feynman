import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HardDrive, Cpu, Zap, Timer, Trash2, ArrowRight, Play, RotateCcw, Power } from 'lucide-react';

type DataPacket = {
    id: string;
    value: string;
    location: 'hdd' | 'ram' | 'cpu';
};

export default function RamVisualizer() {
    const [isPowered, setIsPowered] = useState(true);
    const [ramContent, setRamContent] = useState<DataPacket[]>([]);
    const [hddContent, setHddContent] = useState<DataPacket[]>(
        Array.from({ length: 8 }).map((_, i) => ({
            id: `data-${i}`,
            value: `PROG_${i + 1}`,
            location: 'hdd'
        }))
    );
    const [cpuState, setCpuState] = useState<'idle' | 'fetching' | 'processing'>('idle');
    const [activePacket, setActivePacket] = useState<DataPacket | null>(null);
    const [mode, setMode] = useState<'slow' | 'fast'>('fast'); // Unused in this specific logic but good for toggle if we added "Direct from HDD" mode

    // Simulate data transfer
    const loadToRam = () => {
        if (!isPowered) return;
        setCpuState('fetching');
        // Simulate "Batch Load"
        setTimeout(() => {
            const newRam = hddContent.map(p => ({ ...p, location: 'ram' as const }));
            setRamContent(newRam);
            setCpuState('idle');
        }, 1500);
    };

    const processFromRam = async () => {
        if (!isPowered || ramContent.length === 0) return;

        for (const packet of ramContent) {
            if (!isPowered) break;
            setActivePacket(packet);
            setCpuState('processing');
            // Fast processing
            await new Promise(r => setTimeout(r, 200));
            setActivePacket(null);
        }
        setCpuState('idle');
    };

    const togglePower = () => {
        setIsPowered(!isPowered);
        if (isPowered) {
            // Turning off
            setRamContent([]);
            setCpuState('idle');
            setActivePacket(null);
        }
    };

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto items-center selection:bg-purple-500/30">

            {/* Control Panel */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 w-full flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={togglePower}
                        className={`p-3 rounded-full transition-all ${isPowered ? 'bg-green-500/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.2)]' : 'bg-red-500/20 text-red-400'}`}
                    >
                        <Power className="w-6 h-6" />
                    </button>
                    <div className="flex flex-col">
                        <span className="text-xs uppercase tracking-wider text-gray-500">System Power</span>
                        <span className={`font-mono font-bold ${isPowered ? 'text-green-400' : 'text-red-400'}`}>
                            {isPowered ? 'ONLINE' : 'OFFLINE'}
                        </span>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={loadToRam}
                        disabled={!isPowered || ramContent.length > 0}
                        className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 border border-blue-500/30 rounded-lg disabled:opacity-30 transition-all flex items-center gap-2"
                    >
                        <ArrowRight className="w-4 h-4" />
                        Load Program to RAM
                    </button>
                    <button
                        onClick={processFromRam}
                        disabled={!isPowered || ramContent.length === 0 || cpuState !== 'idle'}
                        className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/30 rounded-lg disabled:opacity-30 transition-all flex items-center gap-2"
                    >
                        <Play className="w-4 h-4" />
                        Run CPU (Fast)
                    </button>
                </div>
            </div>

            {/* Main Board */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full relative">

                {/* HDD Zone */}
                <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/5 flex flex-col items-center gap-4 relative overflow-hidden">
                    <div className="flex items-center gap-2 text-gray-400 mb-2">
                        <HardDrive className="w-6 h-6" />
                        <span className="font-bold tracking-widest text-sm">STORAGE (HDD)</span>
                    </div>
                    <div className="w-full space-y-2">
                        {hddContent.map((item, idx) => (
                            <div key={item.id} className="w-full bg-slate-800/50 p-2 rounded text-xs font-mono text-slate-500 border border-slate-700/50 flex justify-between">
                                <span>0x{idx}00</span>
                                <span>{item.value}</span>
                            </div>
                        ))}
                    </div>
                    {/* Access Indicator */}
                    {cpuState === 'fetching' && (
                        <motion.div
                            className="absolute inset-0 bg-blue-500/5"
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                        />
                    )}
                </div>

                {/* Bus / Transfer Animation Layer */}
                <AnimatePresence>
                    {cpuState === 'fetching' && (
                        <motion.div
                            className="absolute bg-blue-500 w-3 h-3 rounded-full blur-sm z-20"
                            initial={{ top: '50%', left: '20%' }}
                            animate={{ left: '50%' }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                        />
                    )}
                </AnimatePresence>

                {/* RAM Zone */}
                <div className={`rounded-2xl p-6 border flex flex-col items-center gap-4 relative transition-all duration-500 ${isPowered ? 'bg-slate-900/50 border-purple-500/20 shadow-[0_0_30px_-10px_rgba(168,85,247,0.1)]' : 'bg-black border-white/5 grayscale opacity-50'}`}>
                    <div className="flex items-center gap-2 text-purple-400 mb-2">
                        <Zap className={`w-6 h-6 ${isPowered ? 'fill-purple-500/20' : ''}`} />
                        <span className="font-bold tracking-widest text-sm">RAM</span>
                    </div>

                    {/* RAM Grid */}
                    <div className="grid grid-cols-2 gap-2 w-full">
                        {Array.from({ length: 8 }).map((_, i) => {
                            const packet = ramContent[i];
                            const isActive = activePacket?.id === packet?.id;

                            return (
                                <motion.div
                                    key={`ram-${i}`}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{
                                        opacity: packet ? 1 : 0.2,
                                        scale: 1,
                                        backgroundColor: isActive ? 'rgba(168, 85, 247, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                                        borderColor: isActive ? 'rgba(168, 85, 247, 0.8)' : 'rgba(255, 255, 255, 0.1)'
                                    }}
                                    className={`aspect-video rounded border flex items-center justify-center font-mono text-xs ${packet ? 'text-purple-300' : 'text-gray-700'}`}
                                >
                                    {packet ? packet.value : 'EMPTY'}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* CPU Zone */}
                <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/5 flex flex-col items-center gap-4 relative">
                    <div className="flex items-center gap-2 text-blue-400 mb-2">
                        <Cpu className="w-6 h-6" />
                        <span className="font-bold tracking-widest text-sm">CPU</span>
                    </div>

                    <div className="w-32 h-32 rounded-xl bg-slate-950 border border-blue-500/30 flex items-center justify-center relative overflow-hidden">
                        {/* Core Activity Animation */}
                        {cpuState === 'processing' && (
                            <div className="absolute inset-0 bg-blue-500/10 animate-pulse" />
                        )}
                        <span className="font-mono text-xl font-bold text-white z-10">
                            {activePacket ? activePacket.value : 'IDLE'}
                        </span>
                    </div>

                    <div className="text-xs text-center text-gray-500">
                        {cpuState === 'processing'
                            ? 'Processing instruction...'
                            : cpuState === 'fetching'
                                ? 'Waiting for RAM...'
                                : 'Waiting for input'}
                    </div>
                </div>

                {/* Data Path Animation (RAM to CPU) */}
                <AnimatePresence>
                    {activePacket && (
                        <motion.div
                            className="absolute bg-purple-400 w-2 h-2 rounded-full shadow-[0_0_10px_rgba(192,132,252,0.8)] z-30"
                            initial={{ top: '50%', left: '50%' }}
                            animate={{ left: '83%' }} // Approximately CPU center
                            transition={{ duration: 0.1 }}
                        />
                    )}
                </AnimatePresence>

            </div>

            <div className="bg-blue-900/20 border border-blue-500/20 p-4 rounded-xl text-sm text-blue-200 w-full">
                <strong>Experiment:</strong> Turn off the power. Notice how HDD data stays safe, but RAM is wiped instantly? That's <em>volatility</em>.
            </div>
        </div>
    );
}
