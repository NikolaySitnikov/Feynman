import { useState } from 'react';
import { motion } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Cpu, Box, Layers } from 'lucide-react';

export function WordSize({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    // State
    const [wordSize, setWordSize] = useState<32 | 64>(32);
    const [isAnimating, setIsAnimating] = useState(false);
    const [step, setStep] = useState(0); // 0: Idle, 1: Fetching 1st chunk, 2: Fetching 2nd chunk (if 32-bit), 3: Done

    // A large 64-bit number: 0x1122334455667788
    // Split into 4-byte chunks for visualization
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
            <p className="text-lg">
                <strong>Word Size</strong> is the "native" unit of data that a processor (CPU) can handle in a single instruction.
            </p>
            <p className="text-gray-400">
                It determines the width of the CPU's registers. Think of it as the <strong>width of the highway lanes</strong> in the processor. A wider word size allows the CPU to move more data at once.
            </p>

            <div className="space-y-4">
                <div
                    onClick={() => { if (!isAnimating) setWordSize(32); }}
                    className={`p-4 rounded-lg border transition-all cursor-pointer ${wordSize === 32
                        ? 'bg-blue-500/10 border-blue-500 ring-1 ring-blue-500'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                        } ${isAnimating ? 'opacity-50 pointer-events-none' : ''}`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-bold ${wordSize === 32 ? 'text-blue-400' : 'text-gray-300'}`}>32-bit Architecture</h4>
                        <span className="text-xs bg-black/30 px-2 py-0.5 rounded text-gray-400">~4 Gigabytes RAM limit</span>
                    </div>
                    <p className="text-sm text-gray-400">
                        The CPU registers are <strong>32 bits (4 bytes)</strong> wide. To process a 64-bit number or address, it must break it down into two separate operations.
                    </p>
                </div>

                <div
                    onClick={() => { if (!isAnimating) setWordSize(64); }}
                    className={`p-4 rounded-lg border transition-all cursor-pointer ${wordSize === 64
                        ? 'bg-purple-500/10 border-purple-500 ring-1 ring-purple-500'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                        } ${isAnimating ? 'opacity-50 pointer-events-none' : ''}`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-bold ${wordSize === 64 ? 'text-purple-400' : 'text-gray-300'}`}>64-bit Architecture</h4>
                        <span className="text-xs bg-black/30 px-2 py-0.5 rounded text-gray-400">Modern Standard</span>
                    </div>
                    <p className="text-sm text-gray-400">
                        The CPU registers are <strong>64 bits (8 bytes)</strong> wide. It can swallow huge numbers and address petabytes of memory in a single gulp.
                    </p>
                </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg text-sm text-gray-400 border border-white/10 flex items-start gap-3">
                <Layers className="w-5 h-5 flex-shrink-0 mt-0.5 text-yellow-400" />
                <div>
                    <strong>Why did we switch?</strong>
                    <p className="mt-1">
                        The biggest driver was RAM interaction. A 32-bit address can only point to 4GB of RAM (2^32 bytes). As software grew, we simply needed to point to more memory locations!
                    </p>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-8">
            <div className="text-center space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">
                    Task: Load a 64-bit Value
                </h3>
                <div className="flex justify-center items-center gap-2 font-mono text-xl">
                    <span className="text-gray-500">Value:</span>
                    <span className="text-purple-300">0x{chunkHigh}</span>
                    <span className="text-blue-300">{chunkLow}</span>
                </div>
                <button
                    onClick={startTransfer}
                    disabled={isAnimating}
                    className={`
                        mt-4 px-6 py-2 rounded-full font-bold text-sm transition-all
                        ${isAnimating
                            ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-lg hover:shadow-purple-500/25 active:scale-95'
                        }
                    `}
                >
                    {isAnimating ? 'Processing...' : 'Load into CPU'}
                </button>
            </div>

            {/* Animation Stage */}
            <div className="flex-1 relative flex items-center justify-between gap-8 px-4">
                {/* Memory */}
                <div className="flex flex-col items-center gap-2 z-10">
                    <div className="flex items-center gap-2 text-gray-400 mb-2">
                        <Box className="w-4 h-4" />
                        <span className="text-xs font-bold tracking-widest uppercase">RAM</span>
                    </div>
                    <div className="bg-slate-800 border-2 border-slate-600 rounded-lg p-1 space-y-1 w-32">
                        <div className="h-8 bg-slate-700/50 rounded flex items-center justify-center text-xs text-gray-600">...</div>

                        {/* High Word */}
                        <div className={`
                            h-12 border rounded flex items-center justify-center font-mono font-bold transition-colors duration-300
                            ${step >= 1 ? 'bg-purple-500/20 border-purple-500 text-purple-300' : 'bg-slate-700 border-slate-600 text-gray-400'}
                        `}>
                            {chunkHigh}
                        </div>

                        {/* Low Word */}
                        <div className={`
                            h-12 border rounded flex items-center justify-center font-mono font-bold transition-colors duration-300
                            ${(wordSize === 64 && step >= 1) || (wordSize === 32 && step >= 2) ? 'bg-blue-500/20 border-blue-500 text-blue-300' : 'bg-slate-700 border-slate-600 text-gray-400'}
                        `}>
                            {chunkLow}
                        </div>

                        <div className="h-8 bg-slate-700/50 rounded flex items-center justify-center text-xs text-gray-600">...</div>
                    </div>
                </div>

                {/* Data Bus Animation */}
                <div className="flex-1 h-32 relative flex flex-col justify-center gap-4">
                    {/* Bus Label */}
                    <div className="absolute top-0 w-full text-center">
                        <div className={`h-1 mx-4 rounded-full transition-all duration-500 ${isAnimating ? 'bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]' : 'bg-gray-700'}`} />
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 block">Data Bus ({wordSize} bits)</span>
                    </div>

                    {/* Word Size 32 Animations */}
                    {isAnimating && wordSize === 32 && (
                        <>
                            {step === 1 && (
                                <motion.div
                                    initial={{ x: 0, opacity: 1 }}
                                    animate={{ x: "100%", opacity: 0 }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                    className="absolute left-0 bg-blue-500 text-white font-mono p-2 rounded shadow-lg text-xs"
                                >
                                    {chunkLow}
                                </motion.div>
                            )}
                            {step === 2 && (
                                <motion.div
                                    initial={{ x: 0, opacity: 1 }}
                                    animate={{ x: "100%", opacity: 0 }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                    className="absolute left-0 bg-purple-500 text-white font-mono p-2 rounded shadow-lg text-xs"
                                >
                                    {chunkHigh}
                                </motion.div>
                            )}
                        </>
                    )}

                    {/* Word Size 64 Animation */}
                    {isAnimating && wordSize === 64 && (
                        <motion.div
                            initial={{ x: 0, opacity: 1 }}
                            animate={{ x: "100%", opacity: 0 }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="absolute left-0 bg-gradient-to-b from-purple-500 to-blue-500 text-white font-mono p-2 rounded shadow-lg text-xs flex flex-col items-center"
                        >
                            <span>{chunkHigh}</span>
                            <span>{chunkLow}</span>
                        </motion.div>
                    )}
                </div>

                {/* CPU */}
                <div className="flex flex-col items-center gap-2 z-10 w-40">
                    <div className="flex items-center gap-2 text-gray-400 mb-2">
                        <Cpu className="w-4 h-4" />
                        <span className="text-xs font-bold tracking-widest uppercase">CPU Register</span>
                    </div>

                    <div className="relative border-4 border-gray-700 bg-gray-900 rounded-xl p-3 w-full transition-all duration-500"
                        style={{ height: wordSize === 64 ? '180px' : '100px' }}>

                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-800 px-2 text-[10px] text-gray-400 whitespace-nowrap border border-gray-600 rounded">
                            {wordSize}-bit Capacity
                        </div>

                        {/* Register Content */}
                        <div className="flex flex-col gap-1 h-full justify-end">
                            {wordSize === 64 ? (
                                // 64-bit Register View
                                <div className="h-full border border-dashed border-gray-600 rounded flex flex-col overflow-hidden">
                                    <div className={`flex-1 flex items-center justify-center font-mono text-purple-300 transition-opacity duration-300 ${step >= 3 ? 'opacity-100 bg-purple-500/10' : 'opacity-30'}`}>
                                        {step >= 3 ? chunkHigh : '00000000'}
                                    </div>
                                    <div className="w-full h-px bg-gray-700"></div>
                                    <div className={`flex-1 flex items-center justify-center font-mono text-blue-300 transition-opacity duration-300 ${step >= 3 ? 'opacity-100 bg-blue-500/10' : 'opacity-30'}`}>
                                        {step >= 3 ? chunkLow : '00000000'}
                                    </div>
                                </div>
                            ) : (
                                // 32-bit Register View (Needs simulated swap or double handling)
                                <div className="h-full border border-dashed border-gray-600 rounded flex items-center justify-center font-mono overflow-hidden relative">
                                    <div className={`absolute inset-0 flex items-center justify-center bg-blue-500/10 text-blue-300 transition-opacity ${step === 2 ? 'opacity-100' : 'opacity-0'}`}>
                                        {chunkLow}
                                    </div>
                                    <div className={`absolute inset-0 flex items-center justify-center bg-purple-500/10 text-purple-300 transition-opacity ${step === 3 ? 'opacity-100' : 'opacity-0'}`}>
                                        {chunkHigh} <span className="text-[8px] ml-1 text-gray-500 block">(Last)</span>
                                    </div>
                                    {step === 0 && <span className="opacity-30">00000000</span>}
                                </div>
                            )}
                        </div>
                    </div>
                    {wordSize === 32 && (
                        <div className="text-[10px] text-orange-400 mt-2 text-center">
                            ⚠️ Need 2 cycles to move full 64-bit value!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Word Size"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ label: "Byte", id: "byte" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => {
                setWordSize(32);
                setIsAnimating(false);
                setStep(0);
            }}
            experiments={[
                "Select '32-bit Architecture' vs '64-bit Architecture'.",
                "Click 'Load into CPU' and watch the data bus.",
                "Notice how 32-bit requires two trips (Fetch 1, Fetch 2) to move the large number.",
                "64-bit moves the whole chunk in one fluid motion."
            ]}
        />
    );
}
