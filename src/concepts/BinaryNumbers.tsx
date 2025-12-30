import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { BitGroup } from '../components/common/BitGroup';
import { DataReadout } from '../components/common/DataReadout';
import { Calculator } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function BinaryNumbers({ hierarchy, ...props }: any) {
    const [bits, setBits] = useState([false, false, false, false, false]); // 5 bits

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    const decimalValue = bits.reduce((acc, isOn, index) => {
        return acc + (isOn ? Math.pow(2, bits.length - 1 - index) : 0);
    }, 0);

    // Explanation
    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                In <span className="text-purple-400 font-bold">Binary (Base-2)</span>, the position of each bit determines its value.
                Just like Base-10 has 1s, 10s, and 100s places, Base-2 has 1s, 2s, 4s, 8s, 16s, and so on.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-green-400" />
                    Calculating Value
                </h3>
                <p className="text-gray-300 mb-4 text-sm">
                    To transform binary to decimal, you simply <span className="text-white font-bold">add up the values</span> of all positions where the bit is 1.
                </p>
                <div className="font-mono text-sm bg-black/30 p-3 rounded-lg border border-white/5 space-y-1">
                    <div className="text-gray-500">// Example: 10101</div>
                    <div>
                        <span className="text-purple-400">1</span>×16 + <span className="text-gray-600">0</span>×8 + <span className="text-purple-400">1</span>×4 + <span className="text-gray-600">0</span>×2 + <span className="text-purple-400">1</span>×1 = <span className="text-green-400 font-bold">21</span>
                    </div>
                </div>
            </div>

            <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
                <h4 className="text-purple-400 font-bold text-sm uppercase tracking-wide mb-2">Powers of 2</h4>
                <div className="flex gap-2 flex-wrap text-sm font-mono text-gray-400">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <span key={i} className="bg-black/20 px-2 py-1 rounded">2^{i}={Math.pow(2, i)}</span>
                    ))}
                </div>
            </div>
        </div>
    );

    // Visualization
    const visualization = (
        <div className="flex flex-col items-center gap-12 w-full max-w-2xl">
            {/* Bit Group */}
            <div className="flex justify-center w-full">
                <BitGroup
                    bits={bits}
                    onChange={toggleBit}
                    grouping="none"
                    showWeights={true}
                    size="lg" // Larger for this focused demo
                />
            </div>

            {/* Live Math Equation */}
            <div className="min-h-[80px] w-full flex flex-col items-center justify-center p-4 bg-black/40 rounded-2xl border border-white/10">
                <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 text-sm md:text-lg font-mono">
                    <AnimatePresence>
                        {bits.map((isOn, index) => {
                            const weight = Math.pow(2, bits.length - 1 - index);
                            if (!isOn) return null; // Only show active additions

                            // Check if this is the first active item to hide the "+"
                            const isFirstActive = bits.slice(0, index).every(b => !b);

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.5, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.5, width: 0 }}
                                    className="flex items-center gap-2"
                                    layout
                                >
                                    {!isFirstActive && <span className="text-gray-600 font-bold">+</span>}
                                    <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded border border-purple-500/30 font-bold shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                                        {weight}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>

                    {decimalValue === 0 && (
                        <span className="text-gray-500 italic">Toggle bits to see the math...</span>
                    )}

                    {decimalValue > 0 && (
                        <motion.div
                            className="flex items-center gap-3 ml-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <span className="text-gray-400 font-bold">=</span>
                            <span className="text-white font-bold text-2xl">{decimalValue}</span>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Readouts */}
            <div className="flex justify-center gap-6 w-full">
                <DataReadout
                    label="Binary"
                    value={bits.map(b => b ? '1' : '0').join('')}
                    width="fixed"
                />
                <DataReadout
                    label="Decimal"
                    value={decimalValue}
                    color="text-green-400"
                    width="fixed"
                />
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Binary Numbers"
            hierarchy={hierarchy || ["Core Concepts", "Binary Math"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => setBits(Array(5).fill(false))}
            {...props}
            experiments={[
                "Make the number 31 (all bits ON).",
                "Make the number 16 (only the first bit ON).",
                "Notice how each position to the left is exactly double the value."
            ]}
        />
    );
}
