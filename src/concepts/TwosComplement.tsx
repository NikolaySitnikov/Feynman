import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Power, ArrowRightLeft } from 'lucide-react';

export function TwosComplement({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    const [bits, setBits] = useState<boolean[]>([true, false, false, false, false, false, false, true]); // -127 (10000001 in signed is -127? No. 10000000 is -128. 10000001 is -127. Wait. 11111111 is -1. )
    // Let's verify defaults.
    // 1000 0000 = -128
    // 1111 1111 = -1
    // 0111 1111 = 127
    // Defaulting to something interesting. Let's do -1 (All ones) or maybe a small negative number.
    // Let's start with 00000000 (0).

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };



    const { unsignedValue, signedValue } = useMemo(() => {
        const unsigned = bits.reduce((acc, bit, index) => {
            return acc + (bit ? Math.pow(2, 7 - index) : 0);
        }, 0);

        // Calculate signed value manually to show the math logic:
        // MSB (index 0) has weight -128. The rest have normal positive weights.
        const msbWeight = bits[0] ? -128 : 0;
        const restWeight = bits.slice(1).reduce((acc, bit, index) => {
            // index 0 of slice is real index 1 (weight 64)
            return acc + (bit ? Math.pow(2, 6 - index) : 0);
        }, 0);

        return { unsignedValue: unsigned, signedValue: msbWeight + restWeight };
    }, [bits]);

    const explanation = (
        <div className="space-y-6">
            <p>
                We know how to count 0 and positive numbers with binary. But what about <strong>negative numbers</strong>?
            </p>
            <p>
                Computers use a clever trick called <strong>Two's Complement</strong>.
                We repurpose the leftmost bit (Most Significant Bit) to be the <strong>Sign Bit</strong>.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-2">
                <li>If the Sign Bit is <code className="text-green-400">0</code>, the number is positive.</li>
                <li>If the Sign Bit is <code className="text-red-400">1</code>, the number is negative.</li>
            </ul>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 text-sm">
                <p className="mb-2 font-bold text-purple-300">How it works Mathematically:</p>
                <p>
                    In standard binary, the leftmost bit (8th bit) is worth <strong>128</strong>.
                    <br />
                    In Two's Complement, that same bit is worth <strong>-128</strong>.
                </p>
                {/* Dynamic Equation */}
                <div className="mt-3 text-gray-400 text-xs text-center border-t border-white/10 pt-3 font-mono flex flex-wrap justify-center gap-1">
                    {bits.map((b, i) => {
                        const weight = i === 0 ? -128 : Math.pow(2, 7 - i);

                        const isFirst = i === 0;

                        return (
                            <span key={i} className="flex items-center">
                                {!isFirst && <span className="mr-1 opacity-50">+</span>}
                                <span className={b ? (isFirst ? "text-red-400 font-bold" : "text-purple-300") : "text-gray-600"}>
                                    {isFirst && b ? weight : (b ? weight : 0)}
                                </span>
                            </span>
                        );
                    })}
                    <span className="ml-1 text-white">=</span>
                    <span className={`ml-1 font-bold ${signedValue < 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {signedValue}
                    </span>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center justify-center h-full gap-10 w-full">

            {/* Readouts */}
            <div className="flex flex-wrap items-center justify-center gap-8 w-full">
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center min-w-[120px]">
                    <div className="text-3xl font-mono font-bold text-gray-300">
                        {unsignedValue}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Unsigned (0-255)</div>
                </div>

                <ArrowRightLeft className="w-6 h-6 text-gray-600 hidden sm:block" />

                <div className={`bg-white/5 border rounded-xl p-4 flex flex-col items-center min-w-[120px] transition-colors duration-300 ${signedValue < 0 ? 'border-red-500/50 bg-red-500/10' : 'border-green-500/50 bg-green-500/10'}`}>
                    <div className={`text-3xl font-bold font-mono ${signedValue < 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {signedValue}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Signed (-128 to 127)</div>
                </div>
            </div>

            {/* Switches */}
            <div className="flex flex-wrap justify-center gap-2 lg:gap-3 w-full max-w-5xl px-2">
                {bits.map((isOn, index) => {
                    const isSignBit = index === 0;
                    return (
                        <motion.button
                            key={index}
                            layout
                            initial={{ opacity: 0, scale: 1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            onClick={() => toggleBit(index)}
                            className={`
                                flex-shrink-0 relative w-12 h-24 sm:w-14 sm:h-28 rounded-xl flex flex-col items-center justify-between p-2 border transition-all duration-200
                                group
                                ${isOn
                                    ? isSignBit
                                        ? 'bg-gradient-to-b from-red-500 to-red-700 border-red-400 shadow-[0_0_20px_rgba(248,113,113,0.3)]'
                                        : 'bg-gradient-to-b from-purple-500 to-purple-700 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                                    : 'bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700 shadow-lg hover:border-gray-500'
                                }
                            `}
                        >
                            {/* Sign Bit Label */}
                            {isSignBit && (
                                <div className="absolute -top-6 text-[10px] font-bold text-red-400 uppercase tracking-wider">
                                    Sign
                                </div>
                            )}

                            {/* LED */}
                            <div className={`w-2 h-2 rounded-full transition-colors duration-200 ${isOn ? 'bg-white shadow-[0_0_8px_white]' : 'bg-black/50'}`} />

                            {/* Icon */}
                            <Power className={`w-5 h-5 transition-colors duration-200 ${isOn ? 'text-white' : 'text-gray-600'}`} />

                            {/* Place Value */}
                            <span className={`font-mono text-[10px] mb-1 ${isSignBit ? 'text-red-300 font-bold' : 'text-white/40'}`}>
                                {isSignBit ? '-128' : Math.pow(2, 7 - index)}
                            </span>
                        </motion.button>
                    );
                })}


            </div>

            <div className="text-center text-gray-500 text-xs max-w-md mx-auto">
                Notice how flipping the first bit drastically changes the meaning of the number in the Signed world, but just adds/subtracts 128 in the Unsigned world.
            </div>

        </div>
    );

    return (
        <ConceptContainer
            title="Two's Complement"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ label: "Binary Numbers", id: "binary-numbers" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => setBits([true, false, false, false, false, false, false, true])}
            experiments={[
                "Turn on ONLY the sign bit. Only the first switch. See standard -128.",
                "Turn on ALL switches. Unsigned is 255. Signed is -1.",
                "Make the number -2. (Hint: It's all ones except the last one).",
                "Start with 1 (00000001). Now Invert all bits (11111110). This is -2. Add 1 (11111111). That is -1. Wait..."
            ]}
        />
    );
}
