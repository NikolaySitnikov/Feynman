import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { TextInput } from '../components/common/TextInput';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { ArrowDownUp, Server, Cpu, Globe, HelpCircle, Info, Zap } from 'lucide-react';

export function Endianness({ hierarchy, ...props }: any) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);
    const [hexValue, setHexValue] = useState<string>("1A2B3C4D");
    const [mode, setMode] = useState<'BIG' | 'LITTLE'>('BIG');

    // -------------------------------------------------------------------------
    // LOGIC
    // -------------------------------------------------------------------------

    // Ensure 8 hex digits
    const cleanHex = hexValue.replace(/[^0-9A-Fa-f]/g, '').padEnd(8, '0').slice(0, 8).toUpperCase();

    // Split into 4 bytes
    // [MSB, ..., LSB]
    // 1A, 2B, 3C, 4D
    const bytes = [
        { val: cleanHex.slice(0, 2), label: 'MSB', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' },
        { val: cleanHex.slice(2, 4), label: '', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
        { val: cleanHex.slice(4, 6), label: '', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
        { val: cleanHex.slice(6, 8), label: 'LSB', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
    ];

    // Determine memory layout based on mode
    // Big Endian: Address 0 = MSB (Index 0)
    // Little Endian: Address 0 = LSB (Index 3)
    const memoryMapping = mode === 'BIG'
        ? [0, 1, 2, 3] // Map address[i] to bytes[i]
        : [3, 2, 1, 0]; // Map address[i] to bytes[3-i]

    // -------------------------------------------------------------------------
    // EXPLANATION
    // -------------------------------------------------------------------------
    const explanation = (
        <div className="space-y-6">

            {/* 1. The Problem */}
            <ConceptHighlight title="The Problem: Which End Goes First?" color="red" icon={HelpCircle}>
                <p>
                    Imagine you have a number like <InlineHighlight color="purple">42,500,123</InlineHighlight>.
                    In hex, that's <code className="font-mono text-purple-300">0x0288769B</code>.
                    This number needs <strong>4 bytes</strong> of storage.
                </p>
                <p className="mt-4">
                    But computer memory is just a long single-file line of 1-byte slots (Address 0, Address 1, Address 2...).
                    So, how do we fit a 4-byte number into a 1-byte wide slot? We have to break it up and store it one byte at a time.
                </p>
                <p className="mt-4 font-bold text-white">
                    The question is: Which byte goes into Address 0?
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-4 text-gray-300">
                    <li>
                        Should we put the "biggest" part (MSB) first? (Like writing English numbers: Left-to-Right)
                    </li>
                    <li>
                        Or the "smallest" part (LSB) first? (Like putting the units digit first)
                    </li>
                </ul>
            </ConceptHighlight>

            {/* 2. The Analogy */}
            <ConceptHighlight title="The Swiftian Analogy" color="purple" icon={Globe}>
                <p>
                    This is literally the plot of <em>Gulliver's Travels</em>! Two nations went to war over which end of a boiled egg to crack:
                    the Big End or the Little End.
                </p>
                <p className="mt-4">
                    In computers, it's the exact same "war":
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-4 text-gray-300">
                    <li>
                        <strong className="text-red-400">Big-Endian</strong> systems crack the "Big End" (MSB) first.
                    </li>
                    <li>
                        <strong className="text-green-400">Little-Endian</strong> systems crack the "Little End" (LSB) first.
                    </li>
                </ul>
            </ConceptHighlight>

            {/* 3. How It Works */}
            <ConceptHighlight title="How It Works" color="blue" icon={Info}>
                <p className="mb-4">
                    Let's take our hex number <code className="font-mono">1A 2B 3C 4D</code>.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-black/20 p-4 rounded-xl border border-red-500/20">
                        <div className="flex justify-between items-center mb-2">
                            <strong className="text-red-400">Big-Endian (BE)</strong>
                            <span className="text-xs bg-red-500/20 text-red-300 px-2 py-0.5 rounded">The Internet</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-4">
                            Stores the <strong>Most Significant Byte</strong> at the lowest address.
                            It reads "naturally" left-to-right.
                        </p>
                        <div className="font-mono text-center space-y-1 text-sm bg-black/40 p-2 rounded">
                            <div className="flex justify-between px-2 text-gray-500 text-xs"><span>Addr</span><span>Value</span></div>
                            <div className="flex justify-between px-2"><span>00</span><span className="text-red-400 font-bold">1A (MSB)</span></div>
                            <div className="flex justify-between px-2"><span>01</span><span>2B</span></div>
                            <div className="flex justify-between px-2"><span>02</span><span>3C</span></div>
                            <div className="flex justify-between px-2"><span>03</span><span className="text-green-400">4D</span></div>
                        </div>
                    </div>

                    <div className="bg-black/20 p-4 rounded-xl border border-green-500/20">
                        <div className="flex justify-between items-center mb-2">
                            <strong className="text-green-400">Little-Endian (LE)</strong>
                            <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded">x86 Integers</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-4">
                            Stores the <strong>Least Significant Byte</strong> at the lowest address.
                            Optimized for CPU math circuitry.
                        </p>
                        <div className="font-mono text-center space-y-1 text-sm bg-black/40 p-2 rounded">
                            <div className="flex justify-between px-2 text-gray-500 text-xs"><span>Addr</span><span>Value</span></div>
                            <div className="flex justify-between px-2"><span>00</span><span className="text-green-400 font-bold">4D (LSB)</span></div>
                            <div className="flex justify-between px-2"><span>01</span><span>3C</span></div>
                            <div className="flex justify-between px-2"><span>02</span><span>2B</span></div>
                            <div className="flex justify-between px-2"><span>03</span><span className="text-red-400">1A</span></div>
                        </div>
                    </div>
                </div>
            </ConceptHighlight>

            {/* 5. Interactive Trigger */}
            <InteractiveBox title="Try It Yourself" icon={Zap}>
                <p className="text-gray-300 mb-4">
                    See how a single 32-bit integer gets scattered into memory based on the Endianness rule.
                </p>
                <InteractiveTrigger
                    onClick={() => setIsInteractiveOpen(true)}
                />
            </InteractiveBox>

            {/* 4. Whys This Matter */}
            <ConceptHighlight title="Why Does This Matter?" color="green" icon={ArrowDownUp}>
                <p>
                    If a Little-Endian computer (like your laptop) sends a file to a Big-Endian server (the web),
                    and they don't agree on the format, the number <InlineHighlight color="purple">1</InlineHighlight> might be read as <InlineHighlight color="red">16,777,216</InlineHighlight>!
                    Programmers constantly have to "swap bytes" when reading network data or binary files.
                </p>
            </ConceptHighlight>
        </div>
    );

    // -------------------------------------------------------------------------
    // VISUALIZATION
    // -------------------------------------------------------------------------
    const visualization = (
        <div className="flex flex-col h-full gap-8 max-w-4xl mx-auto w-full p-2">

            {/* 1. INPUT SECTION */}
            <div className="flex flex-col md:flex-row gap-8 items-start justify-center">
                {/* Visualizer Display of the WHOLE number */}
                <div className="flex-1 bg-white/5 p-6 rounded-2xl border border-white/10 w-full max-w-md">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">32-Bit Integer (CPU Register)</h3>

                    {/* The 4-Byte Register View */}
                    <div className="flex gap-1 justify-center mb-6">
                        {bytes.map((byte, i) => (
                            <div key={i} className="flex flex-col items-center gap-1 group">
                                <span className={`text-[10px] font-bold ${byte.color} opacity-0 group-hover:opacity-100 transition-opacity`}>
                                    {byte.label || '\u00A0'}
                                </span>
                                <div className={`
                                    w-14 h-14 md:w-16 md:h-16 flex items-center justify-center 
                                    rounded-lg border-2 text-xl font-mono font-bold shadow-lg
                                    ${byte.bg} ${byte.color} ${byte.border}
                                `}>
                                    {byte.val}
                                </div>
                                <span className="text-[10px] text-gray-600 font-mono">Byte {3 - i}</span>
                            </div>
                        ))}
                    </div>

                    <div className="px-2">
                        <TextInput
                            label="Modify Value (Hex)"
                            value={hexValue}
                            onChange={(v) => {
                                // Allow lowercase typing to prevent cursor jump, but filter non-hex
                                const filtered = v.replace(/[^0-9A-Fa-f]/g, '');
                                if (filtered.length <= 8) setHexValue(filtered);
                            }}
                            placeholder="1A2B3C4D"
                            fontMono
                            uppercase
                        />
                    </div>
                </div>

                {/* CONTROLS */}
                <div className="flex flex-col gap-4 justify-center items-center self-center bg-black/40 p-6 rounded-2xl border border-white/10 text-center">
                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                        Storing Mode
                    </div>

                    <button
                        onClick={() => setMode('BIG')}
                        className={`
                            w-48 px-4 py-3 rounded-lg border flex items-center justify-between transition-all
                            ${mode === 'BIG'
                                ? 'bg-red-500/20 border-red-500/50 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                            }
                        `}
                    >
                        <span className="font-bold">Big Endian</span>
                        <Server className="w-4 h-4" />
                    </button>

                    <button
                        onClick={() => setMode('LITTLE')}
                        className={`
                            w-48 px-4 py-3 rounded-lg border flex items-center justify-between transition-all
                            ${mode === 'LITTLE'
                                ? 'bg-green-500/20 border-green-500/50 text-green-300 shadow-[0_0_15px_rgba(34,197,94,0.3)]'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                            }
                        `}
                    >
                        <span className="font-bold">Little Endian</span>
                        <Cpu className="w-4 h-4" />
                    </button>

                    <p className="text-xs text-gray-500 max-w-[200px] mt-2 leading-relaxed">
                        {mode === 'BIG'
                            ? "Writes left-to-right. Address 0 gets the 'Big End' (MSB)."
                            : "Writes 'backwards'. Address 0 gets the 'Little End' (LSB)."
                        }
                    </p>
                </div>

            </div>

            {/* CONNECTION ANIMATION */}
            <div className="relative flex justify-center py-4">
                <ArrowDownUp className="w-8 h-8 text-white/20 animate-pulse" />
            </div>

            {/* 2. MEMORY RESULT */}
            <div className="bg-black/40 p-8 rounded-2xl border border-white/10 min-h-[200px]">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-start gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500 mt-0.5 animate-pulse" />
                    System RAM (Byte-Addressable)
                </h3>

                <div className="grid grid-cols-4 gap-4 md:gap-8">
                    {[0, 1, 2, 3].map((address, slotIndex) => {
                        // In memory, we display Address 0, 1, 2, 3 in order from left to right
                        // We need to find WHICH byte from our `bytes` array goes here.

                        // memoryMapping tells us: [byteIndexForSlot0, byteIndexForSlot1...]
                        const sourceByteIndex = memoryMapping[slotIndex];
                        const byteObj = bytes[sourceByteIndex];

                        return (
                            <div key={address} className="flex flex-col gap-2 relative">
                                {/* Address Header */}
                                <div className="text-xs font-mono text-gray-500 text-center border-b border-white/10 pb-1 mb-2">
                                    ADDR +{address}
                                </div>

                                {/* The Byte Slot - Animate Layout Changes */}
                                <div className="h-20 md:h-24 bg-white/5 rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center">
                                    <div className="absolute inset-0 bg-grid-white/[0.02]" />

                                    <AnimatePresence mode="popLayout">
                                        <motion.div
                                            key={`${mode}-${byteObj.val}`} // Unique key forces rebuild on mode switch
                                            layoutId={`byte-${sourceByteIndex}`} // Magic framer motion shared layout? 
                                            // Actually simple enter/exit works better specific to the slot
                                            initial={{ y: -50, opacity: 0, scale: 0.5 }}
                                            animate={{ y: 0, opacity: 1, scale: 1 }}
                                            exit={{ y: 50, opacity: 0, scale: 0.5 }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 400,
                                                damping: 25,
                                                delay: slotIndex * 0.05 // Stagger effect
                                            }}
                                            className={`
                                                w-14 h-14 md:w-16 md:h-16 flex items-center justify-center 
                                                rounded-lg border-2 text-xl font-mono font-bold shadow-2xl relative z-10
                                                ${byteObj.bg} ${byteObj.color} ${byteObj.border}
                                            `}
                                        >
                                            {byteObj.val}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                                {/* Label indicating what part it is */}
                                <div className={`text-center text-[10px] font-bold uppercase tracking-wider ${byteObj.color || 'text-gray-600'} opacity-70`}>
                                    {sourceByteIndex === 0 ? "MSB (Big)" : sourceByteIndex === 3 ? "LSB (Small)" : "Data"}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );

    return (
        <ConceptContainer
            title="Endianness"
            hierarchy={hierarchy}
            explanation={explanation}
            visualization={visualization}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            onReset={() => {
                setHexValue("1A2B3C4D");
                setMode('BIG');
            }}
            {...props}
            experiments={[
                "Switch to Big Endian. Notice the Red MSB ('1A') goes to Address +0.",
                "Switch to Little Endian. Notice the Green LSB ('4D') goes to Address +0.",
                "Imagine you are reading memory from left to right. Big Endian looks 'correct' to humans, but Little Endian is often faster for computers to calculate with."
            ]}
        />
    );
}
