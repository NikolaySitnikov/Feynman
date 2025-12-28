import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { ArrowLeftRight, Server, Database, ArrowDown } from 'lucide-react';

export function Endianness({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    // State
    const [hexValue, setHexValue] = useState<string>("1A2B3C4D");
    const [endianness, setEndianness] = useState<'BIG' | 'LITTLE'>('BIG');

    // Logic
    // Ensure we have exactly 8 hex chars for 32-bit
    const sanitizedHex = hexValue.replace(/[^0-9A-Fa-f]/g, '').padEnd(8, '0').slice(0, 8).toUpperCase();

    // Split into bytes
    const bytes = [
        sanitizedHex.slice(0, 2),
        sanitizedHex.slice(2, 4),
        sanitizedHex.slice(4, 6),
        sanitizedHex.slice(6, 8)
    ];

    const byteColors = [
        'text-red-300 border-red-500/50 bg-red-500/20',
        'text-blue-300 border-blue-500/50 bg-blue-500/20',
        'text-green-300 border-green-500/50 bg-green-500/20',
        'text-yellow-300 border-yellow-500/50 bg-yellow-500/20'
    ];

    // Determine display order in memory
    // Big Endian: [0]=MSB(red), [1], [2], [3]=LSB(yellow)
    // Little Endian: [0]=LSB(yellow), [1], [2], [3]=MSB(red)
    // Actually, physically in memory:
    // Address 0: Big -> Byte 0 (MSB), Little -> Byte 3 (LSB)
    const memoryBytes = endianness === 'BIG'
        ? [...bytes]
        : [...bytes].reverse();

    const memoryColors = endianness === 'BIG'
        ? [...byteColors]
        : [...byteColors].reverse();

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg">
                <strong>Endianness</strong> describes the order in which a sequence of bytes is stored in computer memory.
            </p>
            <p className="text-gray-400">
                It's like deciding whether to write a number starting from the left (most significant digit first) or the right (least significant digit first).
            </p>

            <div className="space-y-4">
                <div
                    onClick={() => setEndianness('BIG')}
                    className={`p-4 rounded-lg border border-purple-500/20 bg-purple-500/5 transition-all cursor-pointer hover:bg-purple-500/10 ${endianness === 'BIG' ? 'ring-1 ring-purple-500' : ''}`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-purple-300">Big-endian (BE)</h4>
                        <span className="text-xs bg-black/30 px-2 py-0.5 rounded text-gray-400">Most common in Networks</span>
                    </div>
                    <p className="text-sm text-gray-400">
                        The <strong>Most Significant Byte (MSB)</strong> is stored at the smallest memory address.
                        <br />
                        <span className="text-xs opacity-70">"Big end first" - Similar to how we read English (Left-to-Right).</span>
                    </p>
                </div>

                <div
                    onClick={() => setEndianness('LITTLE')}
                    className={`p-4 rounded-lg border border-orange-500/20 bg-orange-500/5 transition-all cursor-pointer hover:bg-orange-500/10 ${endianness === 'LITTLE' ? 'ring-1 ring-orange-500' : ''}`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-orange-300">Little-endian (LE)</h4>
                        <span className="text-xs bg-black/30 px-2 py-0.5 rounded text-gray-400">Standard in x86/x64 CPUs</span>
                    </div>
                    <p className="text-sm text-gray-400">
                        The <strong>Least Significant Byte (LSB)</strong> is stored at the smallest memory address.
                        <br />
                        <span className="text-xs opacity-70">"Little end first" - Seems backward, but simpler for some CPU math.</span>
                    </p>
                </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg text-sm text-gray-400 border border-white/10 flex items-start gap-3">
                <Server className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-400" />
                <div>
                    <strong>Why does this matter?</strong>
                    <p className="mt-1">
                        If you send data from a Little-endian computer (like your PC) to a Big-endian computer (like a server or over the internet), the data might be interpreted backwards unless you swap the bytes!
                    </p>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-8">
            {/* Input Section */}
            <div className="text-center space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">32-bit Integer (Input)</h3>
                <div className="flex justify-center items-center gap-2 text-2xl md:text-4xl font-mono font-bold">
                    <span className="text-gray-500 mr-2">0x</span>
                    {[0, 1, 2, 3].map((idx) => (
                        <div key={idx} className={`px-2 py-1 rounded ${byteColors[idx]}`}>
                            {bytes[idx]}
                        </div>
                    ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500 max-w-sm mx-auto px-10">
                    <span>Most Significant (MSB)</span>
                    <span>Least Significant (LSB)</span>
                </div>
            </div>

            <div className="flex justify-center">
                <ArrowDown className="w-8 h-8 text-gray-600 animate-bounce" />
            </div>

            {/* Memory Layout Simulation */}
            <div className="bg-black/40 rounded-xl border border-white/10 p-6 flex-1 flex flex-col justify-center relative overflow-hidden">
                <div className="flex justify-end items-center gap-2 text-xs text-gray-500 mb-6">
                    <Database className="w-4 h-4" />
                    <span>System Memory</span>
                </div>

                <div className="space-y-6">
                    <div className="flex justify-between items-center mb-2 px-2">
                        <span className="text-sm font-bold text-gray-400">Memory Address</span>
                        <span className="text-sm font-bold text-gray-400">Value Stored</span>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <AnimatePresence mode='popLayout'>
                            {[0, 1, 2, 3].map((_, index) => (
                                <motion.div
                                    key={index} // Keys are index, but content changes
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="flex items-center gap-4 group"
                                >
                                    {/* Address Box */}
                                    <div className="w-24 font-mono text-gray-500 bg-white/5 p-3 rounded-lg border border-white/5 text-center group-hover:border-white/20 transition-colors">
                                        0x{index.toString().padStart(2, '0')}
                                    </div>

                                    <ArrowLeftRight className="w-4 h-4 text-gray-600" />

                                    {/* Value Box - This one animates color/content */}
                                    <motion.div
                                        key={`${endianness}-${index}`} // Re-render animation on mode switch
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className={`flex-1 font-mono text-xl md:text-2xl p-3 rounded-lg border text-center font-bold shadow-lg ${memoryColors[index]}`}
                                    >
                                        {memoryBytes[index]}
                                    </motion.div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <div className="text-center text-sm text-gray-500">
                Current Mode: <span className={`font-bold ${endianness === 'BIG' ? 'text-purple-400' : 'text-orange-400'}`}>{endianness === 'BIG' ? 'Big Endian' : 'Little Endian'}</span>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Endianness"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ label: "Byte", id: "byte" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => {
                setHexValue("1A2B3C4D");
                setEndianness('BIG');
            }}
            experiments={[
                "Toggle between Big and Little Endian. Notice how the byte at address 0x00 changes.",
                "In Little Endian, the 'smallest' address holds the 'smallest' (least significant) end of the number.",
                "Imagine sending the string 'ABCD' (0x41424344). Text is usually stored sequentially (Big Endian logic) even on Little Endian machines!"
            ]}
        />
    );
}
