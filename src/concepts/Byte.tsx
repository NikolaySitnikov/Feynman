import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Power, RotateCcw, BoxSelect, Sliders } from 'lucide-react';

export function Byte({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    // A Byte is fixed at 8 bits. We initialize with 0 (all false).
    const [bits, setBits] = useState<boolean[]>(Array(8).fill(false));

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    const setAll = (val: boolean) => {
        setBits(Array(8).fill(val));
    };

    const decimalValue = useMemo(() => {
        return bits.reduce((acc, bit, index) => {
            // index 0 is MSB (Most Significant Bit) = 128
            // index 7 is LSB (Least Significant Bit) = 1
            return acc + (bit ? Math.pow(2, 7 - index) : 0);
        }, 0);
    }, [bits]);

    const hexValue = decimalValue.toString(16).toUpperCase().padStart(2, '0');
    const binaryString = bits.map(b => b ? '1' : '0').join('');

    // ASCII char: only printable range (32-126) helps visuals, otherwise show dot or code
    let asciiChar = '.';
    if (decimalValue >= 32 && decimalValue <= 126) {
        asciiChar = String.fromCharCode(decimalValue);
    } else {
        const controlCodes = [
            'NUL', 'SOH', 'STX', 'ETX', 'EOT', 'ENQ', 'ACK', 'BEL', 'BS', 'HT',
            'LF', 'VT', 'FF', 'CR', 'SO', 'SI', 'DLE', 'DC1', 'DC2', 'DC3',
            'DC4', 'NAK', 'SYN', 'ETB', 'CAN', 'EM', 'SUB', 'ESC', 'FS', 'GS',
            'RS', 'US'
        ];
        if (decimalValue < 32) asciiChar = controlCodes[decimalValue];
        if (decimalValue === 127) asciiChar = 'DEL';
    }

    const explanation = (
        <div className="space-y-6">
            <p>
                A single bit is useful, but it can only count to 1. To do real work, computers group bits together.
                The most standard group is the <strong>Byte</strong>, which consists of exactly <strong>8 bits</strong>.
            </p>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex gap-1">
                    {Array(8).fill(0).map((_, i) => (
                        <div key={i} className={`w-3 h-4 rounded-sm ${i < 8 ? 'bg-purple-500' : 'bg-gray-700'}`} />
                    ))}
                </div>
                <div className="text-xl font-bold">= 1 Byte</div>
            </div>
            <p>
                With 8 switches, we have 256 possible combinations (2<sup>8</sup>).
                This "magic number" is enough to store:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-2">
                <li>A single letter of written text (ASCII)</li>
                <li>One channel of a color (Red, Green, or Blue)</li>
                <li>A sound sample volume level</li>
            </ul>
            <p>
                We often write bytes in <strong>Hexadecimal</strong> (Hex) because it's shorter.
                Instead of <code className="font-mono text-purple-300">11111111</code>, we write <code className="font-mono text-blue-300">FF</code>.
            </p>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center justify-center h-full gap-10">

            {/* Readouts Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                <Readout label="Decimal" value={decimalValue} color="text-purple-400" />
                <Readout label="Hex" value={`0x${hexValue}`} color="text-blue-400" />
                <Readout label="Binary" value={binaryString} color="text-green-400" font="text-xs" />
                <Readout label="ASCII" value={asciiChar} color="text-orange-400" />
            </div>

            {/* Switches */}
            <div className="flex flex-wrap justify-center gap-2 lg:gap-3 w-full max-w-5xl px-2">
                {bits.map((isOn, index) => (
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
                                ? 'bg-gradient-to-b from-purple-500 to-purple-700 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                                : 'bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700 shadow-lg hover:border-gray-500'
                            }
              `}
                    >
                        {/* LED */}
                        <div className={`w-2 h-2 rounded-full transition-colors duration-200 ${isOn ? 'bg-white shadow-[0_0_8px_white]' : 'bg-black/50'}`} />

                        {/* Icon */}
                        <Power className={`w-5 h-5 transition-colors duration-200 ${isOn ? 'text-white' : 'text-gray-600'}`} />

                        {/* Place Value (128, 64, etc) */}
                        <span className="font-mono text-[10px] text-white/40 mb-1">
                            {Math.pow(2, 7 - index)}
                        </span>
                    </motion.button>
                ))}
            </div>

            {/* Controls */}
            <div className="flex gap-4 w-full max-w-md">
                {/* Slider */}
                <div className="flex-1 flex items-center gap-3 bg-white/5 px-4 rounded-full border border-white/10">
                    <Sliders className="w-4 h-4 text-gray-500" />
                    <input
                        type="range"
                        min="0"
                        max="255"
                        value={decimalValue}
                        onChange={(e) => {
                            const val = parseInt(e.target.value);
                            const newBits = Array(8).fill(false).map((_, i) => !!((val >> (7 - i)) & 1));
                            setBits(newBits);
                        }}
                        className="w-full accent-purple-500 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    />
                </div>

                <button
                    onClick={() => setAll(true)}
                    className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                    title="Set All"
                >
                    <BoxSelect className="w-5 h-5" />
                </button>
                <button
                    onClick={() => setAll(false)}
                    className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                    title="Clear All"
                >
                    <RotateCcw className="w-5 h-5" />
                </button>
            </div>

        </div>
    );

    return (
        <ConceptContainer
            title="The Byte"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware"]}
            prerequisites={[{ label: "Bit", id: "bit" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => setAll(false)}
            experiments={[
                "Slide the slider to 255. Notice what happens to the bits (all ON) and the Hex value (FF).",
                "Try to make the letter 'A' by toggling switches. Hint: Look for ASCII 65.",
                "Toggle the first bit on the left (128). See how much 'weight' it has compared to the rightmost bit."
            ]}
        />
    );
}

function Readout({ label, value, color, font = "text-2xl" }: { label: string, value: string | number, color: string, font?: string }) {
    return (
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col items-center justify-center min-w-[80px]">
            <div className={`font-mono font-bold ${color} ${value.toString().length > 2 ? 'text-lg' : font} truncate max-w-full transition-all`}>
                {value}
            </div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">{label}</div>
        </div>
    );
}
