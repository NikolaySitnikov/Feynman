import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ConceptContainer } from '../components/common/ConceptContainer';

// --- Visualization Component ---

interface BinaryVisualizerProps {
    value: number;
    setValue: (v: number | ((prev: number) => number)) => void;
}

function BinaryVisualizer({ value, setValue }: BinaryVisualizerProps) {
    // Create array of 8 bits (powers of 2)
    const bits = Array.from({ length: 8 }, (_, i) => {
        const power = 7 - i;
        const placeValue = Math.pow(2, power);
        const isOn = (value & placeValue) !== 0;
        return { index: i, power, placeValue, isOn };
    });

    const toggleBit = (placeValue: number) => {
        setValue(prev => prev ^ placeValue);
    };

    return (
        <div className="flex flex-col items-center gap-12 w-full max-w-4xl mx-auto">
            {/* 1. The Bits (Switches) */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 perspective-1000">
                {bits.map((bit) => (
                    <motion.button
                        key={bit.placeValue}
                        onClick={() => toggleBit(bit.placeValue)}
                        className={`
                            relative flex flex-col items-center w-16 md:w-20 h-32 md:h-40 rounded-xl border-2 transition-all duration-300 group
                            ${bit.isOn
                                ? 'bg-purple-500/20 border-purple-500 shadow-[0_0_30px_-5px_rgba(168,85,247,0.4)]'
                                : 'bg-black/40 border-white/10 hover:border-white/20 hover:bg-white/5'}
                        `}
                        whileHover={{ y: -5, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {/* Top Label (Place Value) */}
                        <div className="mt-3 text-xs md:text-sm font-mono text-gray-400 font-bold tracking-wider">
                            {bit.placeValue}
                        </div>

                        {/* Middle (The Bit State) */}
                        <div className="flex-1 flex items-center justify-center">
                            <motion.div
                                key={bit.isOn ? 'on' : 'off'}
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className={`text-3xl md:text-5xl font-bold font-mono ${bit.isOn ? 'text-white drop-shadow-lg' : 'text-gray-700'}`}
                            >
                                {bit.isOn ? '1' : '0'}
                            </motion.div>
                        </div>

                        {/* Bottom Indicator (Light) */}
                        <div className="mb-4">
                            <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${bit.isOn ? 'bg-purple-400 shadow-[0_0_10px_2px_rgba(168,85,247,0.8)]' : 'bg-gray-800'}`} />
                        </div>

                        {/* Active Glow Background */}
                        {bit.isOn && (
                            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent rounded-xl pointer-events-none" />
                        )}
                    </motion.button>
                ))}
            </div>

            {/* 2. The Calculation (Sum) */}
            <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 w-full backdrop-blur-sm">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* The Math */}
                    <div className="flex-1 text-center md:text-left">
                        <div className="text-gray-400 text-sm mb-2 font-mono uppercase tracking-widest">The Math</div>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 font-mono text-lg md:text-xl text-gray-300">
                            {bits.filter(b => b.isOn).map((b, i, arr) => (
                                <React.Fragment key={b.placeValue}>
                                    <span className="text-purple-400 font-bold">{b.placeValue}</span>
                                    {i < arr.length - 1 && <span className="text-gray-600">+</span>}
                                </React.Fragment>
                            ))}
                            {value === 0 && <span className="text-gray-600 italic">0 (no bits set)</span>}
                        </div>
                    </div>

                    {/* Equals Arrow */}
                    <ArrowRight className="hidden md:block w-8 h-8 text-gray-600" />

                    {/* The Result */}
                    <div className="flex flex-col items-center ml-0 md:ml-4 min-w-[120px]">
                        <div className="text-gray-400 text-sm mb-1 font-mono uppercase tracking-widest">Decimal</div>
                        <motion.div
                            key={value}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tabular-nums tracking-tight"
                        >
                            {value}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* 3. Reverse Input Control */}
            <div className="flex items-center gap-4 bg-black/20 p-4 rounded-xl border border-white/5">
                <span className="text-gray-400 text-sm">Set Value directly:</span>
                <input
                    type="number"
                    min={0}
                    max={255}
                    value={value}
                    onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        setValue(Math.min(255, Math.max(0, val)));
                    }}
                    className="w-24 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-purple-500 transition-colors text-center"
                />
            </div>
        </div>
    );
}

// --- Main Concept Component ---

export default function BinaryNumbers(props: any) {
    const [value, setValue] = useState(42);

    return (
        <ConceptContainer
            {...props}
            title="Binary Number System"
            onReset={() => setValue(42)}
            explanation={
                <>
                    <div className="space-y-8">
                        {/* 1. The Problem */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center text-red-400 text-lg font-bold">1</span>
                                The Problem: How do we count with only two fingers?
                            </h2>
                            <p>
                                Imagine a world where you only have two numbers: <strong>0 and 1</strong>.
                                Maybe you're a light switch (ON/OFF). Maybe you're a magnet (North/South).
                                Maybe you're a computer chip that relies on voltage (High/Low).
                            </p>
                            <p className="mt-4">
                                This is the reality for computers. They don't have ten fingers like us; they have billions of tiny switches.
                                <span className="text-yellow-200/90 font-medium"> But here's the headache:</span> How do you represent a number like "42"
                                or "1,000,000" if you can only count to one?
                            </p>
                        </section>

                        {/* 2. The Solution */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 text-lg font-bold">2</span>
                                The Solution: Place Value (But Faster)
                            </h2>
                            <p>
                                We actually solved this problem thousands of years ago with our normal (decimal) numbers, we just don't think about it.
                                When you write <strong>243</strong>, you are actually saying:
                            </p>
                            <div className="my-6 p-6 bg-white/5 rounded-xl font-mono text-center border-l-4 border-blue-500/50">
                                (2 × 100) + (4 × 10) + (3 × 1)
                            </div>
                            <p>
                                Each position is worth <strong>10 times</strong> the one before it. The "1s place", the "10s place", the "100s place".
                            </p>
                            <p className="mt-4">
                                Binary does the exact same thing, but instead of multiplying by 10, we <strong>multiply by 2</strong>.
                                We have the "1s place", the "2s place", the "4s place", the "8s place", and so on.
                            </p>
                        </section>

                        {/* 3. The Aha Moment */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 text-lg font-bold">3</span>
                                The "Aha!" Moment
                            </h2>
                            <p>
                                Here is the beautiful trick: <span className="text-purple-300 font-medium">Any whole number can be made by adding up specific powers of 2.</span>
                            </p>
                            <p className="mt-4">
                                Want to make <strong>13</strong>? That's an 8, a 4, and a 1.
                                <br />
                                <code className="bg-black/30 px-2 py-1 rounded text-purple-300">8 + 4 + 1 = 13</code>
                            </p>
                            <p className="mt-4">
                                In binary, we just put a "1" in those slots and a "0" everywhere else:
                                <br />
                                <code className="bg-black/30 px-2 py-1 rounded text-purple-300">1101</code> (one 8, one 4, no 2s, one 1).
                            </p>
                        </section>
                    </div>
                </>
            }
            visualization={<BinaryVisualizer value={value} setValue={setValue} />}
            experiments={[
                "Make the number 255. Note how every single bit must be turned ON.",
                "Make the number 1. Note how only the right-most bit is ON.",
                "Try to make an odd number. Notice that the '1' bit (the last one) is ALWAYS on for odd numbers. Can you see why?",
                "Type '128' in the input box. See how the heavy lifting moves to the left?"
            ]}
        />
    );
}
