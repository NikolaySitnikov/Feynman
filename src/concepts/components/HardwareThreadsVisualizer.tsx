import { useState, useEffect } from 'react';
import { Play, Pause, Layers, Zap } from 'lucide-react';

// Configuration
const VISIBLE_SLOTS = 10; // Number of future slots visible
const HISTORY_SLOTS = 8;  // Number of past slots visible

export default function HardwareThreadsVisualizer() {
    // Controls
    const [isPlaying, setIsPlaying] = useState(false);
    const [isHyperThreading, setIsHyperThreading] = useState(false);
    const [density, setDensity] = useState(0.5); // 0.1 to 1.0
    const [speedMs, setSpeedMs] = useState(150); // Simulation speed (lower is faster)


    // Refactored Single-State Implementation for Stability
    // ----------------------------------------------------
    const [simState, setSimState] = useState({
        a: Array.from({ length: VISIBLE_SLOTS }).map(() => Math.random() < 0.5),
        b: Array.from({ length: VISIBLE_SLOTS }).fill(true),
        history: Array.from({ length: HISTORY_SLOTS }).fill(null) as ('A' | 'B' | null)[],
        busy: 0,
        total: 0
    });

    // Initial Reset
    useEffect(() => {
        resetSimulation();
    }, []);

    const resetSimulation = () => {
        setIsPlaying(false);
        setSimState({
            a: Array.from({ length: VISIBLE_SLOTS }).map(() => Math.random() < 0.5),
            b: Array.from({ length: VISIBLE_SLOTS }).fill(true),
            history: Array.from({ length: HISTORY_SLOTS }).fill(null) as ('A' | 'B' | null)[],
            busy: 0,
            total: 0
        });
    };

    useEffect(() => {
        if (!isPlaying) return;

        const interval = setInterval(() => {
            setSimState(prev => {
                const headA = prev.a[0];
                const headB = prev.b[0];

                // Logic: Priority to A
                let processed: 'A' | 'B' | null = null;
                if (headA) {
                    processed = 'A';
                } else if (isHyperThreading && headB) {
                    processed = 'B';
                }

                const nextA = Math.random() < density;

                return {
                    a: [...prev.a.slice(1), nextA],
                    b: [...prev.b.slice(1), true], // Infinite B backlog
                    history: [...prev.history.slice(1), processed],
                    busy: prev.busy + (processed ? 1 : 0),
                    total: prev.total + 1
                };
            });
        }, speedMs);
        return () => clearInterval(interval);
    }, [isPlaying, density, isHyperThreading, speedMs]);

    // Derived Visuals
    const efficiency = simState.total > 0 ? ((simState.busy / simState.total) * 100).toFixed(1) : "0.0";


    return (
        <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto">

            {/* Main Visualizer Card */}
            <div className="bg-black/40 border border-white/10 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 text-xs font-mono text-gray-500">
                    Efficiency: <span className="text-white font-bold">{efficiency}%</span> (Busy: {simState.busy}, Total: {simState.total})
                </div>

                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <Layers className="w-6 h-6 text-purple-400" />
                    Hyper-Threading Simulator
                </h3>

                {/* Timeline Container */}
                <div className="flex gap-6 py-8 relative">

                    {/* LABELS COLUMN */}
                    <div className="w-[140px] flex flex-col gap-6 shrink-0 pt-4 text-right z-10">
                        <div>
                            <span className="text-sm font-bold text-blue-400 block">Thread A</span>
                            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block opacity-80">(Priority)</span>
                        </div>
                        <div className={`transition-opacity duration-300 ${isHyperThreading ? 'opacity-100' : 'opacity-30'}`}>
                            <span className="text-sm font-bold text-orange-400 block">Thread B</span>
                            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block opacity-80">(Fill)</span>
                        </div>
                        <div className="pt-6 border-t border-transparent mt-2">
                            <span className="text-sm font-bold text-white block">CPU Output</span>
                            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block opacity-80">(Result)</span>
                        </div>
                    </div>

                    {/* TIMELINE STAGE (Masked) */}
                    <div className="flex-1 relative overflow-hidden">

                        {/* The "Processing" Line - Centered in the Timeline Stage */}
                        <div className="absolute top-0 bottom-0 left-1/2 w-px border-l-2 border-dashed border-white/20 z-0">
                            <div className="absolute top-0 -translate-x-1/2 -mt-4 text-[10px] font-bold uppercase tracking-widest text-gray-500 bg-black/80 px-2 rounded whitespace-nowrap">
                                Processing
                            </div>
                        </div>

                        {/* Rows Container */}
                        <div className="flex flex-col gap-6 w-full pt-4 relative z-10">

                            {/* Thread A Row */}
                            <div className="flex w-full">
                                {/* History (Left of center) - Empty track as input is consumed */}
                                <div className="w-1/2 flex justify-end border-b border-white/5 mr-1 h-6 self-center"></div>
                                {/* Future (Right of center) */}
                                <div className="w-1/2 flex justify-start gap-1 px-1">
                                    {simState.a.map((exists, i) => (
                                        <Block key={`a-${i}`} type={exists ? 'A' : null} />
                                    ))}
                                </div>
                            </div>

                            {/* Thread B Row */}
                            <div className={`flex w-full transition-opacity duration-300 ${isHyperThreading ? 'opacity-100' : 'opacity-30 grayscale'}`}>
                                <div className="w-1/2 flex justify-end border-b border-white/5 mr-1 h-6 self-center"></div>
                                <div className="w-1/2 flex justify-start gap-1 px-1">
                                    {simState.b.map((exists, i) => (
                                        <Block key={`b-${i}`} type={exists ? 'B' : null} color="orange" />
                                    ))}
                                </div>
                            </div>

                            {/* CPU Output Row */}
                            <div className="flex w-full pt-6 border-t border-white/5 mt-2">
                                <div className="w-1/2 flex justify-end gap-1 px-1">
                                    {simState.history.map((val, i) => (
                                        <Block key={`out-${i}`} type={val} color={val === 'A' ? 'blue' : 'orange'} />
                                    ))}
                                </div>
                                <div className="w-1/2"></div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">

                {/* Sliders */}
                <div className="space-y-6 bg-white/5 p-6 rounded-2xl border border-white/10">
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm font-bold text-gray-300">Thread A Density (Gaps)</label>
                            <span className="text-sm font-mono text-blue-400">{density.toFixed(2)}</span>
                        </div>
                        <input
                            type="range"
                            min="0.1"
                            max="0.9"
                            step="0.1"
                            value={density}
                            onChange={(e) => setDensity(parseFloat(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <p className="text-xs text-gray-500 mt-2">Lower density = More gaps for Thread B to fill.</p>
                    </div>

                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm font-bold text-gray-300">Simulation Speed</label>
                            <span className="text-sm font-mono text-gray-400">{speedMs}ms</span>
                        </div>
                        <input
                            type="range"
                            min="50"
                            max="1000"
                            step="50"
                            value={1050 - speedMs} // Invert so right is faster
                            onChange={(e) => setSpeedMs(1050 - parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                        />
                    </div>
                </div>

                {/* Primary Actions */}
                <div className="space-y-4">
                    <button
                        onClick={() => setIsHyperThreading(!isHyperThreading)}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg border transition-all flex items-center justify-center gap-3
                            ${isHyperThreading
                                ? 'bg-blue-600 border-blue-400 text-white shadow-blue-900/20'
                                : 'bg-gray-800 border-white/10 text-gray-400 hover:bg-gray-700'}
                        `}
                    >
                        <Zap className={isHyperThreading ? "fill-white" : ""} />
                        {isHyperThreading ? "Hyper-Threading ACTIVE" : "Enable Hyper-Threading"}
                    </button>

                    <div className="flex gap-4">
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className={`flex-1 py-3 rounded-xl font-bold border transition-all flex items-center justify-center gap-2
                                ${isPlaying
                                    ? 'bg-red-500/10 border-red-500/50 text-red-400 hover:bg-red-500/20'
                                    : 'bg-green-500/10 border-green-500/50 text-green-400 hover:bg-green-500/20'}
                            `}
                        >
                            {isPlaying ? <><Pause className="w-4 h-4" /> Pause</> : <><Play className="w-4 h-4" /> Start Simulation</>}
                        </button>

                        <button
                            onClick={resetSimulation}
                            className="px-6 py-3 rounded-xl font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                        >
                            Reset
                        </button>
                    </div>
                </div>

            </div>

        </div>
    );
}

function Block({ type, color, isGhost }: { type: 'A' | 'B' | null, color?: 'blue' | 'orange', isGhost?: boolean }) {
    if (!type) {
        // IDLE BLOCK
        return (
            <div className="w-10 h-10 border border-white/5 bg-white/5 rounded mx-0.5 shrink-0 flex items-center justify-center">
                <span className="text-[10px] font-mono font-bold text-red-400/50">IDLE</span>
            </div>
        );
    }

    const baseColor = color
        ? color
        : type === 'A' ? 'blue' : 'orange';

    const styles = baseColor === 'blue'
        ? 'bg-blue-600 text-white border-blue-400/50 shadow-[0_0_15px_rgba(37,99,235,0.3)]'
        : 'bg-orange-500 text-black border-orange-400/50 shadow-[0_0_15px_rgba(249,115,22,0.3)]';

    return (
        <div className={`
            w-10 h-10 rounded shadow-lg flex items-center justify-center font-bold font-mono text-sm border
            mx-0.5 shrink-0 transition-all
            ${styles}
            ${isGhost ? 'opacity-30 grayscale' : 'opacity-100'}
        `}>
            {type}
        </div>
    );
}
