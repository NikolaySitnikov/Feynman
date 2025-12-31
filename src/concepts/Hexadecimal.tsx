import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Hash, Package, ArrowRight, Binary } from 'lucide-react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';

// --- Sub-Components for Visualization ---



function BitToggle({ isOn, label, onToggle }: { isOn: boolean; label: string; onToggle: () => void }) {
    return (
        <button
            onClick={onToggle}
            className={`group relative w-16 h-20 md:w-20 md:h-24 rounded-xl flex flex-col items-center justify-center gap-2 border transition-all duration-300 ${isOn
                ? 'bg-purple-500/20 border-purple-500 shadow-[0_0_30px_-5px_rgba(168,85,247,0.4)]'
                : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
        >
            <div className={`text-3xl md:text-4xl font-mono font-bold transition-colors ${isOn ? 'text-white' : 'text-gray-600'}`}>
                {isOn ? '1' : '0'}
            </div>
            <div className={`text-xs uppercase tracking-wider font-bold transition-colors ${isOn ? 'text-purple-300' : 'text-gray-600'}`}>
                {label}
            </div>
            {isOn && (
                <motion.div
                    layoutId={`glow-${label}`}
                    className="absolute inset-0 bg-purple-500/10 rounded-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                />
            )}
        </button>
    );
}

function NibblePacker({ title, bits, onChange, showMath = true }: { title: string, bits: boolean[], onChange: (idx: number) => void, showMath?: boolean }) {
    // Calculate values
    const values = [8, 4, 2, 1];
    const total = bits.reduce((acc, bit, i) => acc + (bit ? values[i] : 0), 0);
    const hexChar = total.toString(16).toUpperCase();

    return (
        <div className="bg-black/20 p-6 rounded-2xl border border-white/5 flex flex-col items-center gap-6">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{title}</h4>

            {/* The Bits */}
            <div className="flex gap-2">
                {bits.map((bit, i) => (
                    <BitToggle
                        key={i}
                        isOn={bit}
                        label={values[i].toString()}
                        onToggle={() => onChange(i)}
                    />
                ))}
            </div>

            {/* The Grouper / Funnel */}
            <div className="relative h-12 w-full flex justify-center items-center">
                <div className="absolute inset-0 flex justify-center">
                    {/* Funnel SVG or simplified visual */}
                    <svg width="200" height="48" viewBox="0 0 200 48" className="opacity-20 text-purple-500 fill-current">
                        <path d="M0 0 L80 48 L120 48 L200 0 Z" />
                    </svg>
                </div>
                {/* Math readout */}
                {showMath && (
                    <div className="z-10 bg-black/50 px-3 py-1 rounded-full border border-white/10 backdrop-blur text-xs font-mono text-gray-400">
                        {bits.map((b, i) => b ? values[i] : 0).filter(v => v > 0).join(' + ') || '0'} = {total}
                    </div>
                )}
            </div>

            {/* The Result Package */}
            <motion.div
                className="w-24 h-24 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl shadow-xl flex items-center justify-center border border-white/20 relative"
                animate={{ scale: [1, 1.05, 1] }}
                key={total} // Pulse on change
                transition={{ duration: 0.2 }}
            >
                <div className="text-5xl font-bold text-white font-mono">{hexChar}</div>
                <div className="absolute -top-3 -right-3 bg-white text-black text-xs font-bold px-2 py-0.5 rounded-full shadow-lg">
                    HEX
                </div>
            </motion.div>
        </div>
    );
}


export function Hexadecimal({ hierarchy, ...props }: any) {
    // State for interactive mode
    // We'll manage two Nibbles (High and Low) to make a Byte
    const [highNibble, setHighNibble] = useState([false, false, false, false]); // 8, 4, 2, 1
    const [lowNibble, setLowNibble] = useState([false, false, false, false]);
    const [isInteractive, setIsInteractive] = useState(false);


    const toggleHigh = (idx: number) => {
        const newBits = [...highNibble];
        newBits[idx] = !newBits[idx];
        setHighNibble(newBits);
    };

    const toggleLow = (idx: number) => {
        const newBits = [...lowNibble];
        newBits[idx] = !newBits[idx];
        setLowNibble(newBits);
    };

    const reset = () => {
        setHighNibble([false, false, false, false]);
        setLowNibble([false, false, false, false]);
    };

    // Calculate Byte Value
    const highVal = highNibble.reduce((acc, b, i) => acc + (b ? [8, 4, 2, 1][i] : 0), 0);
    const lowVal = lowNibble.reduce((acc, b, i) => acc + (b ? [8, 4, 2, 1][i] : 0), 0);
    const byteVal = (highVal << 4) | lowVal;

    const explanation = (
        <div className="space-y-8">
            {/* 1. The Problem */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Binary className="w-5 h-5 text-red-400" />
                    The Problem: Binary is Messy
                </h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                    Imagine you're trying to tell a friend your Wi-Fi password. It's binary.
                    You say: <span className="font-mono bg-white/10 px-1 rounded text-red-300">1101011011110001</span>.
                    Good luck remembering that!
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                    Binary is perfect for machines (who love on/off switches), but it's a nightmare for humans.
                    It's too long, repetitive, and prone to "off-by-one" copy-paste errors.
                    We need a way to <strong>compress</strong> it without losing information.
                </p>
            </div>

            {/* 2. The Analogy */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Package className="w-5 h-5 text-yellow-400" />
                    The Solution: The "Nibble Packer"
                </h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                    Think of binary digits (bits) as loose items—like loose eggs. Carrying 16 loose eggs is risky.
                    But what if we packed them?
                </p>
                <div className="bg-white/5 border-l-4 border-yellow-500 pl-6 py-4 rounded-r-xl">
                    <p className="text-gray-300 italic">
                        "Hexadecimal is just a zipping tool. It takes exactly <strong>4 bits</strong> and packs them into <strong>1 digit</strong>."
                    </p>
                </div>
                <p className="text-lg text-gray-300 leading-relaxed">
                    Why 4 bits? Because <span className="font-mono text-purple-400">2^4 = 16</span>.
                    A group of 4 bits (called a "nibble") can have 16 possible combinations (0000 to 1111).
                    So, we invented a number system with 16 digits to match exactly!
                </p>
            </div>

            {/* 3. The Details (A-F) */}
            <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 text-purple-900/20 rotate-12">
                    <Hash className="w-32 h-32" />
                </div>
                <h4 className="text-purple-400 font-bold mb-4 z-10 relative">The 16 Digit Alphabet</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 z-10 relative">
                    <div className="space-y-1">
                        <div className="text-xs text-gray-500 uppercase">Decimal 0-9</div>
                        <div className="font-mono text-white text-lg">0 1 2 3 ... 9</div>
                        <div className="text-xs text-green-400">Same as usual ✅</div>
                    </div>
                    <div className="space-y-1 col-span-2">
                        <div className="text-xs text-gray-500 uppercase">Decimal 10-15</div>
                        <div className="flex gap-2 font-mono font-bold text-xl text-yellow-400">
                            <span>A</span> <span>B</span> <span>C</span> <span>D</span> <span>E</span> <span>F</span>
                        </div>
                        <div className="text-xs text-yellow-500/80">We ran out of numbers, so we used letters!</div>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-purple-500/20 text-sm text-gray-400">
                    A=10, B=11, C=12, D=13, E=14, F=15.
                </div>
            </div>

            {/* 4. Trigger */}
            <div className="mt-8">
                <InteractiveTrigger
                    onClick={() => setIsInteractive(true)}
                />
            </div>

        </div>
    );

    const visualization = (
        <div className="min-h-[600px] flex flex-col items-center justify-center gap-12 w-full p-4">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <h2 className="text-2xl font-bold text-white mb-2">The Nibble Packer</h2>
                <p className="text-gray-400 max-w-lg mx-auto">
                    Toggle the bits below. Watch how every distinct group of 4 bits maps perfectly to a single Hex digit.
                </p>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">

                {/* High Nibble */}
                <NibblePacker
                    title="High Nibble (Most Significant)"
                    bits={highNibble}
                    onChange={toggleHigh}
                />

                {/* Plus / Combine */}
                <div className="text-gray-600 font-bold hidden md:block text-2xl">+</div>

                {/* Low Nibble */}
                <NibblePacker
                    title="Low Nibble (Least Significant)"
                    bits={lowNibble}
                    onChange={toggleLow}
                />
            </div>

            {/* Final Result */}
            <motion.div
                className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-4"
                layout
            >
                <h4 className="text-gray-500 uppercase tracking-widest text-sm font-bold">Total Byte Value</h4>
                <div className="flex items-center gap-8 text-center">
                    <div>
                        <div className="text-sm text-gray-500 mb-1">Binary</div>
                        <div className="font-mono text-xl text-blue-400 tracking-wider">
                            {highNibble.map(b => b ? '1' : '0').join('')} <span className="text-gray-600"> </span> {lowNibble.map(b => b ? '1' : '0').join('')}
                        </div>
                    </div>
                    <ArrowRight className="text-gray-600" />
                    <div>
                        <div className="text-sm text-gray-500 mb-1">Decimal</div>
                        <div className="font-mono text-xl text-green-400">
                            {byteVal}
                        </div>
                    </div>
                    <ArrowRight className="text-gray-600" />
                    <div>
                        <div className="text-sm text-gray-500 mb-1">Hexadecimal</div>
                        <div className="font-mono text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
                            0x{highVal.toString(16).toUpperCase()}{lowVal.toString(16).toUpperCase()}
                        </div>
                    </div>
                </div>
            </motion.div>

        </div>
    );

    return (
        <ConceptContainer
            title="Hexadecimal"
            hierarchy={hierarchy || ["Core Concepts", "Binary & Hardware"]}
            explanation={explanation}
            visualization={visualization}
            onReset={reset}
            isInteractiveOpen={isInteractive}
            onInteractiveOpen={setIsInteractive}
            {...props}
            experiments={[
                "Make the number '255' (all bits ON). Note it is 'FF'.",
                "Try to make the letter 'A' (10) in the Low Nibble (8+2).",
                "Clear everything and make '128' (Highest bit ON). Note it is '80' in Hex."
            ]}
        />
    );
}

// Make sure to export default for registry laziness if needed, 
// though registry.ts uses named exports often. 
// But the registry loader tries to find *any* component export.
export default Hexadecimal;
