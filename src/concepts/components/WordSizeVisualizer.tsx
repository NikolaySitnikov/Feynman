import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Box, Cpu, Play, RotateCcw, Layers, Pause } from 'lucide-react';

// Total data to move: 16 Bytes (128 bits)
const TOTAL_BYTES = 16;

type WordSize = 8 | 16 | 32 | 64;

export default function WordSizeVisualizer() {
    const [wordSize, setWordSize] = useState<WordSize>(8);
    const [isSimulating, setIsSimulating] = useState(false);
    const [bytesMoved, setBytesMoved] = useState(0);
    const [trips, setTrips] = useState(0);
    const [completed, setCompleted] = useState(false);

    // Calculate how many bytes we move per trip
    const bytesPerTrip = wordSize / 8;
    const totalTripsNeeded = Math.ceil(TOTAL_BYTES / bytesPerTrip);

    // Reset simulation when word size changes
    useEffect(() => {
        handleReset();
    }, [wordSize]);

    const handleReset = () => {
        setIsSimulating(false);
        setBytesMoved(0);
        setTrips(0);
        setCompleted(false);
    };

    // Simulation Loop
    useEffect(() => {
        let interval: any;

        if (isSimulating && !completed) {
            interval = setInterval(() => {
                setBytesMoved(prev => Math.min(prev + bytesPerTrip, TOTAL_BYTES));
                setTrips(t => t + 1);
            }, 800); // Speed of one "trip"
        }

        return () => clearInterval(interval);
    }, [isSimulating, completed, bytesPerTrip]);

    // Check for completion
    useEffect(() => {
        if (bytesMoved >= TOTAL_BYTES && isSimulating) {
            setCompleted(true);
            setIsSimulating(false);
        }
    }, [bytesMoved, isSimulating]);

    return (
        <div className="flex flex-col h-full w-full max-w-5xl mx-auto gap-6 p-4">
            {/* Controls Header */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="flex items-center gap-4">
                    <div className="bg-blue-500/20 p-3 rounded-xl border border-blue-500/30">
                        <Layers className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Data Highway</h2>
                        <p className="text-sm text-gray-400">Select lane width (Word Size)</p>
                    </div>
                </div>

                <div className="flex bg-black/40 p-1 rounded-xl border border-white/5">
                    {[8, 16, 32, 64].map((size) => (
                        <button
                            key={size}
                            onClick={() => !isSimulating && setWordSize(size as WordSize)}
                            disabled={isSimulating}
                            className={`
                                relative px-4 py-2 rounded-lg text-sm font-bold transition-all
                                ${wordSize === size
                                    ? 'text-white shadow-lg'
                                    : 'text-gray-500 hover:text-gray-300'
                                }
                                ${isSimulating ? 'opacity-50 cursor-not-allowed' : ''}
                            `}
                        >
                            {wordSize === size && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-blue-600 rounded-lg shadow-blue-500/20"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">{size}-bit</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Simulation Area */}
            <div className="flex-1 bg-gradient-to-br from-slate-900 to-black rounded-3xl border border-white/10 relative overflow-hidden flex flex-col p-8 md:p-12">

                {/* Background Grid */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
                <div className="absolute inset-0 bg-grid-white/[0.05] pointer-events-none" />

                {/* Status Bar */}
                <div className="flex justify-between items-center mb-12 relative z-10">
                    <div className="flex items-center gap-6">
                        <div className="text-left">
                            <span className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Status</span>
                            <div className={`flex items-center gap-2 ${completed ? 'text-green-400' : (isSimulating ? 'text-blue-400' : 'text-gray-400')}`}>
                                <div className={`w-2 h-2 rounded-full ${completed ? 'bg-green-500' : (isSimulating ? 'bg-blue-500 animate-pulse' : 'bg-gray-500')}`} />
                                <span className="font-mono font-bold">
                                    {completed ? 'TRANSFER COMPLETE' : (isSimulating ? 'MOVING DATA...' : (bytesMoved > 0 ? 'PAUSED' : 'READY'))}
                                </span>
                            </div>
                        </div>
                        <div className="text-left hidden md:block">
                            <span className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Trips Taken</span>
                            <span className="font-mono text-xl font-bold text-white">{trips} / {totalTripsNeeded}</span>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            if (completed) handleReset();
                            else setIsSimulating(!isSimulating);
                        }}
                        className={`
                            px-6 py-3 rounded-xl font-bold font-mono text-sm flex items-center gap-2 transition-all shadow-lg min-w-[140px] justify-center
                            ${completed
                                ? 'bg-white/10 hover:bg-white/20 text-white'
                                : (isSimulating
                                    ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/50'
                                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/25')
                            }
                        `}
                    >
                        {completed ? (
                            <> <RotateCcw className="w-4 h-4" /> RESET </>
                        ) : (
                            isSimulating ? (
                                <> <Pause className="w-4 h-4" /> PAUSE </>
                            ) : (
                                <> <Play className="w-4 h-4" /> {bytesMoved > 0 ? "RESUME" : "START"} </>
                            )
                        )}
                    </button>
                </div>

                {/* Main Visual: Warehouse -> Highway -> Factory */}
                <div className="flex-1 flex items-center justify-between gap-8 relative z-10 min-w-[700px] mx-auto">

                    {/* LEFT: RAM (Warehouse) */}
                    <div className="w-32 flex flex-col items-center gap-3">
                        <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 min-h-[160px] flex flex-col-reverse justify-start gap-1 relative shadow-inner">
                            {/* Stack of boxes representing data */}
                            {Array.from({ length: TOTAL_BYTES }).map((_, i) => (
                                <motion.div
                                    key={`ram-box-${i}`}
                                    initial={false}
                                    animate={{
                                        opacity: i < (TOTAL_BYTES - bytesMoved) ? 1 : 0.2,
                                        scale: i < (TOTAL_BYTES - bytesMoved) ? 1 : 0.9
                                    }}
                                    className="w-full h-2 bg-purple-500/50 rounded-sm border border-purple-400/30"
                                />
                            ))}
                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black px-2 text-[10px] text-gray-500 font-bold tracking-widest uppercase">RAM</span>
                        </div>
                        <div className="text-center">
                            <Box className="w-6 h-6 text-purple-400 mx-auto mb-1" />
                            <p className="text-xs text-purple-300 font-bold">Data Pile</p>
                        </div>
                    </div>

                    {/* MIDDLE: HIGHWAY */}
                    <div className="flex-1 relative h-32 flex flex-col items-center justify-center">
                        {/* Road Surface */}
                        <div className="absolute inset-x-0 h-24 bg-gray-900 border-y-2 border-gray-700 overflow-hidden">
                            {/* Lane Markers */}
                            <div className="absolute inset-0 flex flex-col justify-evenly opacity-30">
                                {Array.from({ length: Math.max(1, wordSize / 16) }).map((_, i) => (
                                    <div key={i} className="border-b border-dashed border-gray-500 w-full" />
                                ))}
                            </div>

                            {/* Moving Road Effect */}
                            {isSimulating && (
                                <motion.div
                                    className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(255,255,255,0.05)_50%)] bg-[length:40px_100%]"
                                    animate={{ backgroundPositionX: ["0px", "-40px"] }}
                                    transition={{ repeat: Infinity, ease: "linear", duration: 0.5 }}
                                />
                            )}
                        </div>

                        {/* Trucks Animation */}
                        <AnimatePresence>
                            {isSimulating && !completed && (
                                <motion.div
                                    key={`truck-${wordSize}`}
                                    initial={{ x: "-45%", opacity: 0, scale: 0.8 }}
                                    animate={{
                                        x: "45%",
                                        opacity: 1,
                                        scale: 1,
                                        transition: {
                                            duration: 0.8,
                                            ease: "circIn",
                                            repeat: Infinity,
                                            repeatDelay: 0
                                        }
                                    }}
                                    exit={{
                                        x: "60%",
                                        opacity: 0,
                                        transition: { duration: 0.2 }
                                    }}
                                    className="absolute z-20 flex items-center justify-center"
                                >
                                    {/* Truck Body scales with Word Size */}
                                    <div className={`
                                        bg-blue-600 text-white rounded-lg shadow-lg shadow-blue-500/40 flex items-center justify-center gap-2 border border-blue-400 overflow-hidden
                                        ${wordSize === 64 ? 'w-48 h-16' :
                                            wordSize === 32 ? 'w-32 h-12' :
                                                wordSize === 16 ? 'w-24 h-10' : 'w-16 h-8'}
                                    `}>
                                        <Truck className={`
                                            text-white/90
                                            ${wordSize === 64 ? 'w-8 h-8' :
                                                wordSize === 32 ? 'w-6 h-6' :
                                                    wordSize === 16 ? 'w-5 h-5' : 'w-4 h-4'}
                                        `} />
                                        <span className="font-mono font-bold text-xs md:text-sm whitespace-nowrap">
                                            {wordSize} bits
                                        </span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="absolute -bottom-8 text-center w-full">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 bg-black px-2 whitespace-nowrap">
                                Bus Width: {wordSize} Bits
                            </span>
                        </div>
                    </div>

                    {/* RIGHT: CPU (Factory) */}
                    <div className="w-32 flex flex-col items-center gap-3">
                        <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 min-h-[160px] flex flex-col justify-end gap-1 relative shadow-inner">
                            {/* Stack of boxes arriving */}
                            {Array.from({ length: TOTAL_BYTES }).map((_, i) => (
                                <motion.div
                                    key={`cpu-box-${i}`}
                                    initial={{ opacity: 0 }}
                                    animate={{
                                        opacity: i < bytesMoved ? 1 : 0.1,
                                        scale: i < bytesMoved ? 1 : 0.8
                                    }}
                                    className="w-full h-2 bg-green-500/50 rounded-sm border border-green-400/30"
                                />
                            ))}
                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black px-2 text-[10px] text-gray-500 font-bold tracking-widest uppercase">CPU</span>
                        </div>
                        <div className="text-center">
                            <Cpu className="w-6 h-6 text-green-400 mx-auto mb-1" />
                            <p className="text-xs text-green-300 font-bold">Processed</p>
                        </div>
                    </div>

                </div>
            </div>

            {/* Metrics Footer */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="text-gray-400 text-xs mb-1">Packet Size</div>
                    <div className="font-mono text-lg font-bold text-white">{wordSize} Bits</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="text-gray-400 text-xs mb-1">Bytes per Cycle</div>
                    <div className="font-mono text-lg font-bold text-blue-300">{bytesPerTrip} B</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="text-gray-400 text-xs mb-1">Total Cycles</div>
                    <div className="font-mono text-lg font-bold text-purple-300">{totalTripsNeeded}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="text-gray-400 text-xs mb-1">Efficiency</div>
                    <div className="font-mono text-lg font-bold text-green-300">
                        {Math.round((bytesPerTrip / 8) * 100)}%
                    </div>
                </div>
            </div>
        </div>
    );
}
