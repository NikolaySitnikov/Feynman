import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { SegmentedControl } from '../components/common/SegmentedControl';

import { TextInput } from '../components/common/TextInput';
import { ArrowDown, Server } from 'lucide-react';

export function Endianness() {
    // State
    const [hexValue, setHexValue] = useState<string>("1A2B3C4D");
    const [endianness, setEndianness] = useState<'BIG' | 'LITTLE'>('BIG');

    // Logic
    // Ensure we have exactly 8 hex chars for 32-bit (pad or truncate)
    const sanitizedHex = hexValue.replace(/[^0-9A-Fa-f]/g, '').padEnd(8, '0').slice(0, 8).toUpperCase();

    // Split into bytes
    const bytes = [
        sanitizedHex.slice(0, 2),
        sanitizedHex.slice(2, 4),
        sanitizedHex.slice(4, 6),
        sanitizedHex.slice(6, 8)
    ];

    // Colors fixed by significance (0=MSB .. 3=LSB)
    const byteColors = [
        'bg-red-500/20 text-red-300 border-red-500/50',    // MSB
        'bg-blue-500/20 text-blue-300 border-blue-500/50',
        'bg-green-500/20 text-green-300 border-green-500/50',
        'bg-yellow-500/20 text-yellow-300 border-yellow-500/50' // LSB
    ];

    // Determine display order in memory
    // Big Endian: [0]=MSB(red), [1], [2], [3]=LSB(yellow)
    // Little Endian: [0]=LSB(yellow), [1], [2], [3]=MSB(red)


    // Not used by MemoryGrid directly but useful for explanation if needed
    // Actually MemoryGrid takes just strings. We need to style them?
    // MemoryGrid uses RegisterBox. RegisterBox supports `color` prop but it's text color.
    // It doesn't support full bg styling easily unless we update it.
    // But `MemoryGrid` is "reusable".
    // Wait, the previous implementation had nice color blocks.
    // `MemoryGrid` is a bit generic. 
    // Maybe I should NOT use MemoryGrid if I want specific per-byte coloring that tracks movement?
    // Or I can use `RegisterBox` in a custom map like I did for `BitMasking` with `FlagItem`.
    // Let's do custom mapping to preserve the nice visuals.

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                <span className="text-white font-bold">Endianness</span> describes the order bytes are stored in memory.
                It's like deciding whether to write "Left-to-Right" or "Right-to-Left".
            </p>

            <div className="space-y-4">
                <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-xl">
                    <h4 className="flex justify-between items-center font-bold text-purple-300 mb-1">
                        Big-endian (BE)
                        <span className="text-xs bg-purple-500/20 px-2 py-0.5 rounded text-purple-200">Network Standard</span>
                    </h4>
                    <p className="text-sm text-gray-400">
                        The <strong>Most Significant Byte (MSB)</strong> is stored first (at the smallest address).
                        <br />
                        <span className="opacity-70 text-xs">Like reading English: "1234" &rarr; 1 is first.</span>
                    </p>
                </div>

                <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl">
                    <h4 className="flex justify-between items-center font-bold text-orange-300 mb-1">
                        Little-endian (LE)
                        <span className="text-xs bg-orange-500/20 px-2 py-0.5 rounded text-orange-200">x86/x64 CPUs</span>
                    </h4>
                    <p className="text-sm text-gray-400">
                        The <strong>Least Significant Byte (LSB)</strong> is stored first.
                        <br />
                        <span className="opacity-70 text-xs">Like writing a number backwards.</span>
                    </p>
                </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-900/10 rounded-xl border border-blue-500/10">
                <Server className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                <p className="text-sm text-blue-200/80">
                    <strong>Critical:</strong> Sending data between a PC (Little) and the Internet (Big) requires swapping bytes, or the data will be corrupted!
                </p>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-8 max-w-xl mx-auto w-full">
            {/* Input Value */}
            <div className="flex flex-col gap-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                <TextInput
                    label="32-bit Integer (0x)"
                    value={hexValue}
                    onChange={(val) => setHexValue(val.toUpperCase())}
                    maxLength={8}
                    fontMono={true}
                    placeholder="1A2B3C4D"
                />

                {/* Visual Byte Breakdown */}
                <div className="flex justify-center gap-2">
                    {bytes.map((b, i) => (
                        <div key={i} className={`
                            w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-lg font-bold font-mono border
                            ${byteColors[i]}
                        `}>
                            {b}
                        </div>
                    ))}
                </div>
                <div className="flex justify-between text-[10px] text-gray-500 px-1 uppercase tracking-wider font-bold">
                    <span>MSB (Most Sig)</span>
                    <span>LSB (Least Sig)</span>
                </div>
            </div>

            {/* Mode Selector */}
            <div className="flex flex-col items-center gap-4">
                <ArrowDown className="w-6 h-6 text-gray-600 animate-bounce" />
                <SegmentedControl
                    options={[
                        { value: 'BIG', label: 'Big Endian' },
                        { value: 'LITTLE', label: 'Little Endian' }
                    ]}
                    value={endianness}
                    onChange={(val) => setEndianness(val as 'BIG' | 'LITTLE')}
                />
            </div>

            {/* Memory Simulation */}
            <div className="bg-black/20 rounded-2xl border border-white/5 p-6 flex flex-col gap-4">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-gray-500 px-2">
                    <span>Address</span>
                    <span>Stored Value</span>
                </div>

                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {[0, 1, 2, 3].map((addressOffset) => {
                            // Calculate which original byte index corresponds to this memory slot
                            const originalIndex = endianness === 'BIG' ? addressOffset : 3 - addressOffset;
                            const byteValue = bytes[originalIndex];
                            const colorClass = byteColors[originalIndex];

                            return (
                                <motion.div
                                    key={addressOffset}
                                    layout
                                    className="flex items-center gap-4 group"
                                >
                                    {/* Address */}
                                    <div className="w-20 font-mono text-gray-500 bg-white/5 py-2 px-3 rounded-lg border border-white/5 text-center text-sm">
                                        0x{addressOffset.toString().padStart(2, '0')}
                                    </div>

                                    {/* Arrow */}
                                    <div className="flex-1 h-px bg-white/10" />

                                    {/* Value - Animates */}
                                    <motion.div
                                        key={`${endianness}-${addressOffset}`} // Force re-render on switch to trigger animation
                                        initial={{ opacity: 0, scale: 0.8, x: 20 }}
                                        animate={{ opacity: 1, scale: 1, x: 0 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                        className={`
                                            w-14 h-12 flex items-center justify-center rounded-lg font-bold font-mono border shadow-lg
                                            ${colorClass}
                                        `}
                                    >
                                        {byteValue}
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>
            <div className="text-center text-xs text-gray-500">
                Notice how the bytes map to addresses based on the mode.
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Endianness"
            hierarchy={["Core Concepts", "Memory"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => {
                setHexValue("1A2B3C4D");
                setEndianness('BIG');
            }}
            prevConcept={{ id: 'bit-masking', label: 'Bit Masking' }}
            nextConcept={{ id: 'word-size', label: 'Word Size' }}
            experiments={[
                "Toggle modes. Watch address 0x00. In Big Endian it holds 1A (MSB). In Little Endian it holds 4D (LSB).",
                "Try inputting 'AABBCCDD'. It makes the pattern easier to see."
            ]}
        />
    );
}
