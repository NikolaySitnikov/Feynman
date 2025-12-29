import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { RegisterBox } from '../components/common/RegisterBox';
import { Cpu, Box, Layers, ArrowRight } from 'lucide-react';

export function WordSize() {
    // State
    const [wordSize, setWordSize] = useState<32 | 64>(32);
    const [isAnimating, setIsAnimating] = useState(false);
    const [step, setStep] = useState(0); // 0: Idle, 1: Fetching 1st chunk, 2: Fetching 2nd chunk (if 32-bit), 3: Done

    // A large 64-bit number: 0x1122334455667788
    const chunkHigh = "11223344";
    const chunkLow = "55667788";

    const startTransfer = () => {
        setIsAnimating(true);
        setStep(0);

        // Animation sequence
        setTimeout(() => setStep(1), 500); // Start Fetch 1

        if (wordSize === 32) {
            setTimeout(() => setStep(2), 2000); // Start Fetch 2
            setTimeout(() => {
                setStep(3);
                setIsAnimating(false);
            }, 3500);
        } else {
            // 64-bit completes in one go
            setTimeout(() => {
                setStep(3);
                setIsAnimating(false);
            }, 2000);
        }
    };

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                <span className="text-white font-bold">Word Size</span> is the native width of the CPU's registers and data paths.
                It determines how much data the processor can swallow in a single gulp.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                    onClick={() => { if (!isAnimating) setWordSize(32); }}
                    className={`p-4 rounded-xl border transition-all text-left ${wordSize === 32
                        ? 'bg-blue-500/10 border-blue-500 ring-1 ring-blue-500'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                        } ${isAnimating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <div className="flex justify-between items-start mb-2">
                        <h4 className={`font-bold ${wordSize === 32 ? 'text-blue-400' : 'text-gray-300'}`}>32-bit Architecture</h4>
                        <span className="text-[10px] bg-black/40 px-2 py-1 rounded text-gray-400">Old Standard</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Registers are <strong className="text-white">4 bytes</strong> wide.
                        Handles large numbers (64-bit) in two separate steps.
                    </p>
                </button>

                <button
                    onClick={() => { if (!isAnimating) setWordSize(64); }}
                    className={`p-4 rounded-xl border transition-all text-left ${wordSize === 64
                        ? 'bg-purple-500/10 border-purple-500 ring-1 ring-purple-500'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                        } ${isAnimating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <div className="flex justify-between items-start mb-2">
                        <h4 className={`font-bold ${wordSize === 64 ? 'text-purple-400' : 'text-gray-300'}`}>64-bit Architecture</h4>
                        <span className="text-xs bg-black/40 px-2 py-1 rounded text-gray-400">Modern Standard</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Registers are <strong className="text-white">8 bytes</strong> wide.
                        Can process huge numbers and addresses in a single operation.
                    </p>
                </button>
            </div>

            <div className="p-4 bg-yellow-500/10 rounded-xl border border-yellow-500/20 flex gap-3">
                <Layers className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                <p className="text-sm text-yellow-100/80">
                    <strong>Why upgrade?</strong> Memory! A 32-bit CPU handles addresses up to 4GB (2^32).
                    64-bit CPUs can address effectively infinite RAM (16 Exabytes).
                </p>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-8 max-w-4xl mx-auto w-full">
            {/* Control Header */}
            <div className="flex flex-col items-center gap-4 text-center">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">Operation: Load 64-bit Value</h3>
                <div className="flex items-center gap-1 font-mono text-2xl md:text-3xl font-bold bg-black/30 px-6 py-3 rounded-xl border border-white/5">
                    <span className="text-gray-600 mr-2">VALUE:</span>
                    <span className="text-purple-400">{chunkHigh}</span>
                    <span className="text-blue-400">{chunkLow}</span>
                </div>
                <button
                    onClick={startTransfer}
                    disabled={isAnimating}
                    className={`
                        mt-2 px-8 py-3 rounded-full font-bold text-sm transition-all shadow-lg flex items-center gap-2
                        ${isAnimating
                            ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-purple-500/25 active:scale-95'
                        }
                    `}
                >
                    {isAnimating ? 'Processing...' : 'Load into CPU'} <ArrowRight className="w-4 h-4" />
                </button>
            </div>

            {/* Simulation Stage */}
            <div className="flex-1 min-h-[300px] relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 px-4 py-8 bg-black/20 rounded-3xl border border-white/5 overflow-hidden">

                {/* 1. RAM */}
                <div className="flex flex-col items-center gap-4 z-10 w-40">
                    <div className="flex items-center gap-2 text-gray-400">
                        <Box className="w-4 h-4" />
                        <span className="text-xs font-bold tracking-widest uppercase">RAM</span>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-2 w-full space-y-2">
                        <div className="h-8 flex items-center justify-center text-xs text-gray-600 border border-transparent">...</div>

                        <div className={`
                            relative transition-all duration-300 rounded-lg overflow-hidden
                            ${step >= 1 ? 'ring-2 ring-purple-500' : ''}
                        `}>
                            <RegisterBox
                                name="ADDR+0"
                                value={chunkHigh}
                                active={step >= 1}
                                color="text-purple-300"
                                size="sm"
                            />
                        </div>

                        <div className={`
                             relative transition-all duration-300 rounded-lg overflow-hidden
                             ${(wordSize === 64 && step >= 1) || (wordSize === 32 && step >= 2) ? 'ring-2 ring-blue-500' : ''}
                        `}>
                            <RegisterBox
                                name="ADDR+4"
                                value={chunkLow}
                                active={(wordSize === 64 && step >= 1) || (wordSize === 32 && step >= 2)}
                                color="text-blue-300"
                                size="sm"
                            />
                        </div>

                        <div className="h-8 flex items-center justify-center text-xs text-gray-600 border border-transparent">...</div>
                    </div>
                </div>

                {/* 2. Data Bus (Animated Connection) */}
                <div className="flex-1 h-32 md:h-2 w-32 md:w-auto relative flex flex-col justify-center items-center">
                    {/* Bus Line */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className={`w-1 h-full md:w-full md:h-1 rounded-full transition-colors duration-500 ${isAnimating ? 'bg-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.4)]' : 'bg-gray-700'}`} />
                    </div>
                    <span className="absolute -top-6 text-[10px] text-gray-500 uppercase tracking-widest bg-black px-2">
                        Data Bus ({wordSize} bits)
                    </span>

                    {/* Flying Bits - 32 Bit Mode */}
                    {isAnimating && wordSize === 32 && (
                        <>
                            {step === 1 && (
                                <motion.div
                                    initial={{ offsetDistance: "0%" }}
                                    animate={{ offsetDistance: "100%" }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                    className="absolute bg-blue-500 text-white font-mono px-2 py-1 rounded shadow-lg text-xs font-bold z-20"
                                    style={{ offsetPath: "path('M -100 0 L 100 0')" }} // Simplified horizontal move visual
                                >
                                    {/* Using simple translation instead of offsetPath for robustness if path implies SVG */}
                                </motion.div>
                            )}
                            {/* Reimplementing simple Translation for reliability across browsers/containers */}
                        </>
                    )}

                    {/* Animated Packets */}
                    <AnimatePresence>
                        {isAnimating && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                {/* Helper to animate from Left (RAM) to Right (CPU) */}
                                {/* We assume standard row layout on desktop. */}

                                {/* 32-bit: Low Chunk First? Usually High address depends on endianness, but let's assume sequential fetch */}
                                {wordSize === 32 && step === 1 && (
                                    <motion.div
                                        initial={{ x: "-100%", opacity: 0, scale: 0.5 }}
                                        animate={{ x: "100%", opacity: 1, scale: 1 }}
                                        exit={{ x: "200%", opacity: 0 }}
                                        transition={{ duration: 1 }}
                                        className="bg-blue-600 text-white font-mono px-3 py-1 rounded shadow-lg text-sm font-bold"
                                    >
                                        {chunkLow}
                                    </motion.div>
                                )}
                                {wordSize === 32 && step === 2 && (
                                    <motion.div
                                        initial={{ x: "-100%", opacity: 0, scale: 0.5 }}
                                        animate={{ x: "100%", opacity: 1, scale: 1 }}
                                        exit={{ x: "200%", opacity: 0 }}
                                        transition={{ duration: 1 }}
                                        className="bg-purple-600 text-white font-mono px-3 py-1 rounded shadow-lg text-sm font-bold"
                                    >
                                        {chunkHigh}
                                    </motion.div>
                                )}

                                {/* 64-bit: Both at once */}
                                {wordSize === 64 && step === 1 && (
                                    <motion.div
                                        initial={{ x: "-100%", opacity: 0, scale: 0.5 }}
                                        animate={{ x: "100%", opacity: 1, scale: 1 }}
                                        exit={{ x: "200%", opacity: 0 }}
                                        transition={{ duration: 1 }}
                                        className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-mono px-3 py-2 rounded shadow-lg text-sm font-bold flex gap-1"
                                    >
                                        <span>{chunkHigh}</span><span>{chunkLow}</span>
                                    </motion.div>
                                )}
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                {/* 3. CPU Register */}
                <div className="flex flex-col items-center gap-4 z-10 w-44">
                    <div className="flex items-center gap-2 text-gray-400">
                        <Cpu className="w-4 h-4" />
                        <span className="text-xs font-bold tracking-widest uppercase">CPU Register</span>
                    </div>

                    <div className={`
                        relative bg-gray-900 border-2 border-gray-600 rounded-xl p-3 w-full transition-all duration-500 overflow-hidden flex flex-col justify-end gap-1
                        ${wordSize === 64 ? 'h-32' : 'h-24'}
                    `}>
                        <div className="absolute top-2 right-2 flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[9px] text-gray-500 uppercase">{wordSize}-bit</span>
                        </div>

                        {/* Register Slots */}
                        {wordSize === 64 ? (
                            <div className="flex flex-col w-full bg-black/40 rounded border border-white/10 overflow-hidden">
                                <div className={`h-8 flex items-center justify-center font-mono font-bold text-sm transition-all ${step >= 3 ? 'text-purple-300 bg-purple-500/20' : 'text-gray-700'}`}>
                                    {step >= 3 ? chunkHigh : '00000000'}
                                </div>
                                <div className="h-px bg-white/5 w-full" />
                                <div className={`h-8 flex items-center justify-center font-mono font-bold text-sm transition-all ${step >= 3 ? 'text-blue-300 bg-blue-500/20' : 'text-gray-700'}`}>
                                    {step >= 3 ? chunkLow : '00000000'}
                                </div>
                            </div>
                        ) : (
                            // 32-bit View (Shows only 32 bit capacity, so acts like it's overwriting or waiting for 2 steps? 
                            // Usually a 32-bit reg holds 32 bits. We can't fit 64 bits.
                            // The simulation implies we are loading a 64-bit value INTO A 64-BIT CPU? 
                            // Or loading into two 32-bit registers?
                            // The text says "Handles large numbers in two separate steps".
                            // Let's visualize filling two halves of a *virtual* value or just show one active register getting filled.
                            // Let's stack them to show the full value "eventually" arriving or being processed.
                            <div className="flex flex-col w-full gap-1">
                                <div className={`h-8 flex items-center justify-center font-mono font-bold text-sm rounded transition-all border ${step >= 2 ? 'border-purple-500/50 bg-purple-500/20 text-purple-300' : 'border-gray-800 text-gray-700'}`}>
                                    {step >= 2 ? chunkHigh : (step === 0 ? '00000000' : '...')}
                                </div>
                                <div className={`h-8 flex items-center justify-center font-mono font-bold text-sm rounded transition-all border ${step >= 1 ? 'border-blue-500/50 bg-blue-500/20 text-blue-300' : 'border-gray-800 text-gray-700'}`}>
                                    {step === 1 ? chunkLow : (step >= 2 ? chunkLow : (step === 0 ? '00000000' : '...'))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Word Size"
            hierarchy={["Core Concepts", "Computer Architecture"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => {
                setWordSize(32);
                setIsAnimating(false);
                setStep(0);
            }}
            prevConcept={{ id: 'endianness', label: 'Endianness' }}
            nextConcept={{ id: 'cpu', label: 'The CPU' }}
            experiments={[
                "Select '32-bit'. Watch how it takes two trips to fetch the data (High 32, Low 32).",
                "Select '64-bit'. See it fetch everything in one smooth action.",
                "This seemingly small difference doubles performance for large data operations!"
            ]}
        />
    );
}
