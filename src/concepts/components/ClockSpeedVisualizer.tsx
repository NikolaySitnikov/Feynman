import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, AlertTriangle, Gauge } from 'lucide-react';

export default function ClockSpeedVisualizer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [clockSpeed, setClockSpeed] = useState(1); // Hz (approximate for vis)
    const [cycleCount, setCycleCount] = useState(0);
    const [instructionsCompleted, setInstructionsCompleted] = useState(0);
    const [isOverclocked, setIsOverclocked] = useState(false);
    const [stability, setStability] = useState(100);

    // Refs for animation loop
    const lastTickRef = useRef<number>(0);
    const animationFrameRef = useRef<number | null>(null);

    useEffect(() => {
        if (clockSpeed > 8) {
            setIsOverclocked(true);
        } else {
            setIsOverclocked(false);
            setStability(100);
        }
    }, [clockSpeed]);

    useEffect(() => {
        if (!isPlaying) {
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
            return;
        }

        const interval = 1000 / clockSpeed;

        const loop = (timestamp: number) => {
            if (!lastTickRef.current) lastTickRef.current = timestamp;
            const elapsed = timestamp - lastTickRef.current;

            if (elapsed > interval) {
                setCycleCount(c => c + 1);

                // Logic for instruction completion
                // If stable, we complete instructions. If unstable, we might drop them.
                let successChance = 1.0;
                if (isOverclocked) {
                    // Stability drops over time if overclocked
                    setStability(prev => Math.max(0, prev - 0.5));
                    successChance = stability / 100;
                }

                if (Math.random() < successChance) {
                    setInstructionsCompleted(c => c + 1);
                }

                lastTickRef.current = timestamp;
            }

            animationFrameRef.current = requestAnimationFrame(loop);
        };

        animationFrameRef.current = requestAnimationFrame(loop);

        return () => {
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        };
    }, [isPlaying, clockSpeed, isOverclocked, stability]);

    const handleReset = () => {
        setIsPlaying(false);
        setCycleCount(0);
        setInstructionsCompleted(0);
        setClockSpeed(1);
        setIsOverclocked(false);
        setStability(100);
    };

    return (
        <div className="flex flex-col gap-6 p-6 min-h-[600px]">
            {/* Header / Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/50 p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center">
                    <span className="text-slate-400 text-sm uppercase tracking-wider mb-1">Clock Speed</span>
                    <div className="flex items-baseline gap-1">
                        <span className={`text-3xl font-mono font-bold ${isOverclocked ? 'text-red-400' : 'text-blue-400'}`}>
                            {clockSpeed.toFixed(1)}
                        </span>
                        <span className="text-slate-500">Hz</span>
                    </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center">
                    <span className="text-slate-400 text-sm uppercase tracking-wider mb-1">Instructions Done</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-mono font-bold text-green-400">
                            {instructionsCompleted}
                        </span>
                    </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
                    <span className="text-slate-400 text-sm uppercase tracking-wider mb-1">System Stability</span>
                    <div className="flex items-baseline gap-1 relative z-10">
                        <span className={`text-3xl font-mono font-bold ${stability < 50 ? 'text-red-500' : 'text-purple-400'}`}>
                            {stability.toFixed(0)}%
                        </span>
                    </div>
                    {/* Background stability meter */}
                    <div
                        className={`absolute bottom-0 left-0 h-1 transition-all duration-300 ${stability < 50 ? 'bg-red-500' : 'bg-purple-500'}`}
                        style={{ width: `${stability}%` }}
                    />
                </div>
            </div>

            {/* Main Visualization Area */}
            <div className="flex-1 bg-slate-950 rounded-2xl border border-white/10 relative overflow-hidden flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />

                {/* The Metronome / Clock Signal */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <div className="mb-2 text-xs text-slate-500 uppercase tracking-widest">Clock Signal</div>
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 1, 0.5],
                            filter: isOverclocked ? ["drop-shadow(0 0 0px red)", "drop-shadow(0 0 20px red)", "drop-shadow(0 0 0px red)"] : "none"
                        }}
                        transition={{
                            duration: 1 / clockSpeed,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className={`w-4 h-4 rounded-full ${isOverclocked ? 'bg-red-500' : 'bg-blue-500'}`}
                    />
                    {/* Visual Wave extending down */}
                    <motion.div
                        className={`w-0.5 h-32 bg-gradient-to-b ${isOverclocked ? 'from-red-500/50' : 'from-blue-500/50'} to-transparent`}
                        animate={{
                            height: ["0%", "100%", "0%"],
                            opacity: [0.2, 0.8, 0]
                        }}
                        transition={{
                            duration: 1 / clockSpeed,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    />
                </div>

                {/* The "Processor" (Drummer / Worker) */}
                <div className="flex gap-12 items-end relative z-10">
                    {/* Worker 1: Fetch */}
                    <Worker
                        role="Fetch"
                        color="text-cyan-400"
                        bgColor="bg-cyan-500/20"
                        borderColor="border-cyan-500/30"
                        cycleCount={cycleCount}
                        isGlitching={isOverclocked && stability < 80}
                    />

                    {/* Worker 2: Decode */}
                    <Worker
                        role="Decode"
                        color="text-purple-400"
                        bgColor="bg-purple-500/20"
                        borderColor="border-purple-500/30"
                        cycleCount={cycleCount}
                        delay={1} // Offset by 1 cycle
                        isGlitching={isOverclocked && stability < 60}
                    />

                    {/* Worker 3: Execute */}
                    <Worker
                        role="Execute"
                        color="text-amber-400"
                        bgColor="bg-amber-500/20"
                        borderColor="border-amber-500/30"
                        cycleCount={cycleCount}
                        delay={2}
                        isGlitching={isOverclocked && stability < 40}
                    />
                </div>

                {/* Overclock Warning Overlay */}
                <AnimatePresence>
                    {stability < 20 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-red-500/10 z-50 pointer-events-none flex items-center justify-center"
                        >
                            <div className="bg-black/80 backdrop-blur-md border border-red-500/50 p-6 rounded-xl text-red-400 flex flex-col items-center">
                                <AlertTriangle className="w-12 h-12 mb-2 animate-bounce" />
                                <h2 className="text-xl font-bold">SYSTEM CRITICAL</h2>
                                <p>Thermal Throttling Imminent</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>

            {/* Controls */}
            <div className="bg-slate-900/80 backdrop-blur-md rounded-xl border border-white/10 p-6">
                <div className="flex flex-col md:flex-row items-center gap-6">

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-12 h-12 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-lg shadow-blue-500/20"
                        >
                            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
                        </button>
                        <button
                            onClick={handleReset}
                            className="p-3 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                        >
                            <RotateCcw className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 w-full space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-400 font-medium flex items-center gap-2">
                                <Gauge className="w-4 h-4" /> Clock Frequency
                            </span>
                            <span className={isOverclocked ? "text-red-400 font-bold" : "text-blue-400 font-bold"}>
                                {clockSpeed <= 8 ? 'Normal' : 'OVERCLOCKED'}
                            </span>
                        </div>
                        <input
                            type="range"
                            min="0.5"
                            max="12"
                            step="0.5"
                            value={clockSpeed}
                            onChange={(e) => setClockSpeed(parseFloat(e.target.value))}
                            className={`w-full h-2 rounded-full appearance-none cursor-pointer transition-colors ${isOverclocked ? 'bg-red-900/50 accent-red-500' : 'bg-slate-700 accent-blue-500'
                                }`}
                        />
                        <div className="flex justify-between text-xs text-slate-500 font-mono">
                            <span>0.5 Hz</span>
                            <span>12 Hz</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

function Worker({ role, color, bgColor, borderColor, cycleCount, isGlitching }: any) {
    // Actually we want them to animate ON the beat.

    return (
        <div className="flex flex-col items-center gap-4">
            {/* The "Hammer" or Tool */}
            <motion.div
                animate={isGlitching ? {
                    y: [0, -5, 5, -2, 0],
                    x: [0, -2, 2, 0],
                    rotate: [0, 5, -5, 0]
                } : {
                    y: [0, -20, 0], // Hammer motion
                }}
                transition={isGlitching ? {
                    duration: 0.2, // Fast random twitch
                    repeat: Infinity
                } : {
                    duration: 0.2, // Quick hit
                    ease: "easeIn"
                }}
                key={cycleCount} // Re-trigger on cycle
                className={`text-6xl select-none filter drop-shadow-lg ${isGlitching ? 'opacity-50 blur-[1px]' : 'opacity-100'}`}
            >
                {role === 'Fetch' ? '📦' : role === 'Decode' ? '🔍' : '🔨'}
            </motion.div>

            {/* The Box / Desk */}
            <div className={`w-32 h-24 rounded-lg border ${borderColor} ${bgColor} flex items-center justify-center relative overflow-hidden backdrop-blur-sm`}>
                <div className={`font-mono font-bold text-lg ${color}`}>
                    {role}
                </div>
                {/* Activity Indicator */}
                <motion.div
                    className={`absolute inset-0 bg-white/20`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.3 }}
                    key={cycleCount + 'flash'}
                />
            </div>

            {/* Status Text */}
            <div className="h-6 text-xs text-center font-mono text-slate-500">
                {isGlitching ? <span className="text-red-500 font-bold">MISS!</span> : <span>Idle</span>}
            </div>
        </div>
    )
}
