import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Power, Plus, Minus, Lightbulb } from 'lucide-react';

export function Bit({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    const [bits, setBits] = useState<boolean[]>([false, false, false]);

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    const addBit = () => {
        if (bits.length < 8) setBits([...bits, false]);
    };

    const removeBit = () => {
        if (bits.length > 1) setBits(bits.slice(0, -1));
    };

    const decimalValue = bits.reduce((acc, bit, index) => {
        return acc + (bit ? Math.pow(2, bits.length - 1 - index) : 0);
    }, 0);

    const totalPatterns = Math.pow(2, bits.length);

    const explanation = (
        <div className="space-y-6">
            <p>
                Imagine a single light switch. It can be either <strong>ON</strong> or <strong>OFF</strong>.
                There is no "maybe", no "kind of". It's a binary choice.
                In the world of computers, we call this a <strong>Bit</strong> (Binary Digit).
            </p>
            <p>
                A bit is the smallest atom of information. Like that light switch, it holds just one of two values:
                <code className="bg-white/10 px-1.5 py-0.5 rounded mx-1 text-purple-300">1</code> (ON) or
                <code className="bg-white/10 px-1.5 py-0.5 rounded mx-1 text-purple-300">0</code> (OFF).
            </p>
            <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <h4 className="text-blue-300 font-bold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" />
                    The Power of Two
                </h4>
                <p className="text-sm">
                    One switch gives you 2 possibilities. But what if you add another?
                    Now you have 4 combinations (OFF-OFF, OFF-ON, ON-OFF, ON-ON).
                    Add a third, and you have 8. The complexity explodes exponentially!
                </p>
            </div>
            <p>
                Everything you see on a computer—this text, the colors, the videos—is just a massive mountain of these
                tiny switches, flipped ON or OFF billions of times a second.
            </p>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center justify-center h-full gap-8">
            {/* Controls */}
            <div className="flex items-center gap-4 bg-white/5 p-2 rounded-full border border-white/10">
                <button
                    onClick={removeBit}
                    disabled={bits.length <= 1}
                    className="p-2 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                    <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-mono text-gray-400">{bits.length} bits</span>
                <button
                    onClick={addBit}
                    disabled={bits.length >= 8}
                    className="p-2 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                    <Plus className="w-4 h-4" />
                </button>
            </div>

            {/* Switches */}
            <div className="flex flex-wrap justify-center gap-4 w-full max-w-5xl">
                <AnimatePresence mode='popLayout'>
                    {bits.map((isOn, index) => (
                        <motion.button
                            key={index}
                            layout
                            initial={{ opacity: 0, scale: 1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 30
                            }}
                            onClick={() => toggleBit(index)}
                            className={`
                flex-shrink-0 relative w-16 h-28 rounded-2xl flex flex-col items-center justify-between p-4 border transition-all duration-300
                ${isOn
                                    ? 'bg-gradient-to-b from-purple-500 to-purple-700 border-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.4)]'
                                    : 'bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700 shadow-xl'
                                }
              `}
                        >
                            {/* LED Status */}
                            <div className={`
                w-3 h-3 rounded-full transition-colors duration-300
                ${isOn ? 'bg-white shadow-[0_0_10px_white]' : 'bg-black/50'}
              `} />

                            {/* Power Icon */}
                            <Power className={`w-6 h-6 transition-colors duration-300 ${isOn ? 'text-white' : 'text-gray-600'}`} />

                            {/* Bit Value Label */}
                            <span className="font-mono text-xs opacity-50">
                                {Math.pow(2, bits.length - 1 - index)}
                            </span>
                        </motion.button>
                    ))}
                </AnimatePresence>
            </div>

            {/* Value Readout */}
            <div className="flex gap-8 text-center">
                <div>
                    <div className="text-3xl font-bold font-mono text-purple-400">
                        {decimalValue}
                    </div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">Decimal Value</div>
                </div>
                <div className="w-px bg-white/10" />
                <div>
                    <div className="text-3xl font-bold font-mono text-blue-400">
                        {totalPatterns}
                    </div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">Total Patterns</div>
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="The Bit"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => setBits([false, false, false])}
            experiments={[
                "Toggle switches to make the decimal value exactly 7.",
                "Add bits until you have 8 switches. What is the maximum number you can make?",
                "Try to make the number 10 using the fewest number of bits possible."
            ]}
        />
    );
}
