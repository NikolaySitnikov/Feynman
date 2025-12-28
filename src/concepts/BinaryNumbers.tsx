import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Calculator } from 'lucide-react';

export function BinaryNumbers({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    // We'll use 6 bits to keep the math manageable visualy but complex enough to be interesting (up to 63)
    const [bits, setBits] = useState<boolean[]>([false, false, true, false, true, false]); // Start with 10101 (21)

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    const totalValue = bits.reduce((acc, bit, index) => {
        return acc + (bit ? Math.pow(2, bits.length - 1 - index) : 0);
    }, 0);

    const explanation = (
        <div className="space-y-6">
            <p>
                We've seen bits and bytes, but how does a computer actually <em>count</em>?
            </p>
            <p>
                In our decimal system (Base 10), place values are multiples of 10: <strong>1s, 10s, 100s</strong>.
                <br />
                In Binary (Base 2), place values are multiples of 2: <strong>1, 2, 4, 8, 16, 32...</strong>
            </p>
            <p>
                To find the value of a binary number, we simply look at which switches are ON (1) and add up their place values.
            </p>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 font-mono text-sm leading-relaxed">
                <div className="text-gray-400 mb-2">// Decimal Example (345)</div>
                <div>3 x 100 = 300</div>
                <div>4 x 10  =  40</div>
                <div>5 x 1   =   5</div>
                <div className="border-t border-white/20 mt-1 pt-1 text-purple-300">Total   = 345</div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center justify-center h-full gap-8 w-full">

            {/* Main Interactive Bits */}
            <div className="flex gap-2 lg:gap-3 flex-wrap justify-center">
                {bits.map((isOn, index) => {
                    const placeValue = Math.pow(2, bits.length - 1 - index);
                    return (
                        <div key={index} className="flex flex-col items-center gap-2">
                            {/* Place Value Header */}
                            <div className="text-xs font-mono text-gray-500 mb-1">2<sup>{bits.length - 1 - index}</sup></div>
                            <div className={`text-sm font-bold font-mono px-2 py-0.5 rounded ${isOn ? 'bg-purple-500/20 text-purple-300' : 'text-gray-600'}`}>
                                {placeValue}
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => toggleBit(index)}
                                className={`
                                    w-12 h-16 lg:w-14 lg:h-20 rounded-lg border-2 flex items-center justify-center text-xl font-bold font-mono transition-all duration-200
                                    ${isOn
                                        ? 'bg-purple-500 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                                        : 'bg-black/40 border-gray-700 text-gray-600 hover:border-gray-500'
                                    }
                                `}
                            >
                                {isOn ? '1' : '0'}
                            </motion.button>
                        </div>
                    );
                })}
            </div>

            {/* Dynamic Equation */}
            <div className="w-full bg-black/40 rounded-xl p-6 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-blue-500" />
                <div className="flex flex-wrap items-center gap-2 font-mono text-sm sm:text-lg justify-center text-gray-400">

                    <span className="flex items-center gap-1">
                        <Calculator className="w-4 h-4 mr-2 opacity-50" />
                        Sum =
                    </span>

                    {bits.map((isOn, index) => {
                        const placeValue = Math.pow(2, bits.length - 1 - index);
                        if (!isOn) return null; // Only show active bits in equation for clarity? Or show all 0s? 
                        // Showing all allows user to see the structure better. Let's try showing only ONs first for cleaner math.
                        // Actually, educational-wise, showing (1 * 16) + (0 * 8) is very clear.
                        return (
                            <motion.div
                                key={index}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex items-center"
                            >
                                <span className={`flex items-baseline ${isOn ? 'text-white' : 'text-gray-600'}`}>
                                    <span className="text-xs opacity-50 mr-0.5">({isOn ? 1 : 0}×)</span>
                                    <span className={isOn ? "text-purple-300 font-bold" : ""}>{placeValue}</span>
                                </span>
                                {index < bits.length - 1 && <span className="mx-2 text-gray-600">+</span>}
                            </motion.div>
                        );
                    })}

                    <span className="mx-2 text-white">=</span>
                    <motion.span
                        key={totalValue}
                        initial={{ scale: 1.5, color: '#a855f7' }}
                        animate={{ scale: 1, color: '#fff' }}
                        className="text-2xl font-bold text-white"
                    >
                        {totalValue}
                    </motion.span>
                </div>

                {/* Visual Sum Helper */}
                <div className="mt-6 flex flex-wrap justify-center gap-1">
                    <AnimatePresence>
                        {bits.map((isOn, index) => {
                            if (!isOn) return null;
                            const placeValue = Math.pow(2, bits.length - 1 - index);
                            return (
                                <motion.div
                                    key={`block-${index}`}
                                    initial={{ width: 0, opacity: 0 }}
                                    animate={{ width: placeValue * 4, opacity: 1 }} // Width proportional to value
                                    exit={{ width: 0, opacity: 0 }}
                                    className="h-2 bg-purple-500 rounded-sm"
                                    title={`Value: ${placeValue}`}
                                />
                            )
                        })}
                    </AnimatePresence>
                </div>
            </div>

        </div>
    );

    return (
        <ConceptContainer
            title="Binary Numbers"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ label: "Bit", id: "bit" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => setBits([false, false, true, false, true, false])}
            experiments={[
                `Make the number 21 (16 + 4 + 1). Notice the pattern ${21 === totalValue ? "✅" : ""}`,
                "Turn on all switches. What is the total? (Hint: It's one less than the next power of 2)",
                "Count up from 0 to 5 one by one. Watch how the bits 'carry' over like an odometer."
            ]}
        />
    );
}
