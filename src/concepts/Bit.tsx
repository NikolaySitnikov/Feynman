import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { BitSwitch } from '../components/common/BitSwitch';
import { DataReadout } from '../components/common/DataReadout';
import { AlertTriangle, Lightbulb } from 'lucide-react';

export function Bit() {
    const [bits, setBits] = useState([false, false]);

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    const decimalValue = (bits[0] ? 2 : 0) + (bits[1] ? 1 : 0);
    const totalPatterns = 4; // 2^2

    // Explanation Content
    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                The <span className="text-purple-400 font-bold">Bit</span> is the fundamental unit of digital information.
                Like a light switch, it can only be in one of two states:
                <span className="text-white font-bold mx-1">1 (On)</span> or
                <span className="text-gray-500 font-bold mx-1">0 (Off)</span>.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    How Computers "Think"
                </h3>
                <p className="text-gray-300 mb-4">
                    Computers don't understand decimal numbers (0-9) like humans do. Instead, they use
                    <span className="text-purple-300 font-bold mx-1">Binary</span> (Base-2),
                    where everything is represented by combinations of bits.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="bg-black/20 p-3 rounded-lg border border-white/5">
                        <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Single Bit</div>
                        <div className="text-xl font-bold text-white">2 Possibilities</div>
                        <div className="text-xs text-purple-400 mt-1">0 or 1</div>
                    </div>
                    <div className="bg-black/20 p-3 rounded-lg border border-white/5">
                        <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Two Bits</div>
                        <div className="text-xl font-bold text-white">4 Possibilities</div>
                        <div className="text-xs text-purple-400 mt-1">00, 01, 10, 11</div>
                    </div>
                </div>
            </div>

            <div className="flex gap-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                <div className="space-y-1">
                    <h4 className="text-yellow-500 font-bold text-sm uppercase tracking-wide">Analogy</h4>
                    <p className="text-sm text-yellow-200/80 leading-relaxed">
                        Think of a bit as a coin. It can land on Heads (1) or Tails (0).
                        With one coin, you have 2 outcomes. With two coins, you have 4 outcomes (HH, HT, TH, TT).
                        Every time you add a bit, you <span className="text-white font-bold">double</span> the possible patterns!
                    </p>
                </div>
            </div>
        </div>
    );

    // Visualization Content
    const visualization = (
        <div className="flex flex-col items-center gap-12 w-full max-w-2xl">
            {/* Interactive Bits */}
            <div className="flex justify-center gap-8 md:gap-16">
                {bits.map((isOn, index) => (
                    <BitSwitch
                        key={index}
                        isOn={isOn}
                        onToggle={() => toggleBit(index)}
                        label={`Bit ${1 - index} (Value: ${index === 0 ? 2 : 1})`}
                        size="lg"
                        color={index === 0 ? 'purple' : 'blue'}
                    />
                ))}
            </div>

            {/* Readouts */}
            <div className="flex flex-wrap justify-center gap-4 w-full">
                <DataReadout
                    label="Binary Pattern"
                    value={`${bits[0] ? '1' : '0'}${bits[1] ? '1' : '0'}`}
                    width="fixed"
                    size="xl"
                />

                <div className="text-2xl font-bold text-gray-600 flex items-center">=</div>

                <DataReadout
                    label="Decimal Value"
                    value={decimalValue}
                    width="fixed"
                    color="text-purple-400"
                    size="xl"
                />
            </div>

            {/* Total Patterns Visualizer */}
            <div className={`
                p-4 rounded-xl border transition-colors duration-500 text-center
                ${decimalValue === 3 ? 'bg-purple-500/20 border-purple-500/50' : 'bg-white/5 border-white/10'}
            `}>
                <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Pattern Index</div>
                <div className="text-3xl font-bold text-white">
                    {decimalValue + 1} <span className="text-xl text-gray-500 font-normal">/ {totalPatterns}</span>
                </div>
                <div className="text-xs text-gray-400 mt-2">
                    Possibility {decimalValue + 1} of {totalPatterns} enabled
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="The Bit"
            hierarchy={["Core Concepts", "Data Fundamentals"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => setBits([false, false])}
            nextConcept={{ id: 'byte', label: 'The Byte' }}
            experiments={[
                "Click the switches above to toggle them.",
                "Find the pattern for the number '3' (both ON).",
                "See how the decimal value changes instantly."
            ]}
        />
    );
}
