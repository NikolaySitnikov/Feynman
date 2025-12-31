import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { BitGroup } from '../components/common/BitGroup';
import { DataReadout } from '../components/common/DataReadout';
import { InputSlider } from '../components/common/InputSlider';
import { Box, Package, Type, Palette } from 'lucide-react';

export function Byte({ hierarchy, ...props }: any) {
    // State for the byte value (0-255)
    // Default to 'a' (97) to show something recognizable initially
    const [value, setValue] = useState(97);
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    // Helper to get bit array from number (MSB at index 0)
    const getBits = (val: number) => {
        return Array.from({ length: 8 }, (_, i) => !!((val >> (7 - i)) & 1));
    };

    const bits = getBits(value);

    // Toggle a specific bit
    const toggleBit = (index: number) => {
        // index 0 is MSB (128), index 7 is LSB (1)
        const bitWeight = Math.pow(2, 7 - index);
        const isSet = (value & bitWeight) !== 0;

        if (isSet) {
            setValue(value - bitWeight);
        } else {
            setValue(value + bitWeight);
        }
    };

    const getHex = (v: number) => v.toString(16).toUpperCase().padStart(2, '0');
    const getBinary = (v: number) => v.toString(2).padStart(8, '0');

    // ASCII helper
    const getAscii = (v: number) => {
        if (v < 32) {
            const table = ["NUL", "SOH", "STX", "ETX", "EOT", "ENQ", "ACK", "BEL", "BS", "TAB", "LF", "VT", "FF", "CR", "SO", "SI", "DLE", "DC1", "DC2", "DC3", "DC4", "NAK", "SYN", "ETB", "CAN", "EM", "SUB", "ESC", "FS", "GS", "RS", "US"];
            return table[v];
        }
        if (v === 127) return 'DEL';
        if (v === 32) return 'Space';
        if (v > 126) return 'Ext.';
        return String.fromCharCode(v);
    };

    const asciiLabel = getAscii(value);
    const isSpecial = value < 32 || value > 126 || value === 127;

    // --- Content / Narrative ---
    const explanation = (
        <div className="space-y-6 text-lg text-gray-300 leading-relaxed md:max-w-2xl">
            {/* 1. The Problem */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Box className="w-5 h-5 text-red-400" />
                    The "Loose Change" Problem
                </h3>
                <p>
                    Imagine trying to buy a house using only pennies. You'd have millions of tiny coins to count, carry, and track. It would be a nightmare.
                </p>
                <p>
                    In computing, a single <strong>Bit</strong> is like that penny. It's too small to be useful on its own. It can only say "Yes" or "No". You can't write a letter, store a color, or count past 1 with just a single bit.
                </p>
            </div>

            {/* 2. The Solution / Analogy */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Package className="w-5 h-5 text-blue-400" />
                    The Standard Carton
                </h3>
                <p>
                    So, computer engineers decided to standardise. They agreed to ship bits in standard packs of <strong>8</strong>.
                    We call this package a <span className="text-purple-400 font-bold">Byte</span>.
                </p>
                <p>
                    A Byte is the "standard carton" of the digital world. Almost everything in your computer's memory is addressed, stored, and moved around in these 8-bit chunks.
                </p>
            </div>

            {/* 3. The Aha Moment - Why 8? */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Type className="w-5 h-5 text-green-400" />
                    Why 8? The Magic Number
                </h3>
                <p>
                    Why not 10? Or 100? Because 8 bits gives us <strong className="text-white">256</strong> possible combinations (2<sup>8</sup>).
                </p>
                <p>
                    This turned out to be the <em>perfect</em> amount of space to store a single letter of the English alphabet (A-Z, a-z), plus numbers (0-9), punctuation, and special control codes. This mapping is called <strong>ASCII</strong>.
                </p>
            </div>

            {/* Interactive Trigger */}
            <div className="py-2">
                <h3 className="text-xl font-bold text-white mb-4">See It In Action</h3>
                <p className="mb-6">
                    Launch the visualizer to see how different patterns of 8 switches can create numbers, colors, and text characters.
                </p>
                <InteractiveTrigger
                    onClick={() => setIsInteractiveOpen(true)}
                />
            </div>
        </div>
    );

    // --- Visualization ---
    const visualization = (
        <div className="flex flex-col items-center gap-8 w-full max-w-4xl mx-auto p-4">

            {/* Top Section: The Switches */}
            <div className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col items-center gap-8">
                <div className="flex items-center gap-3 mb-2 opacity-80">
                    <Package className="w-5 h-5 text-purple-400" />
                    <span className="text-sm font-bold tracking-widest uppercase text-purple-300">The Byte (8 Bits)</span>
                </div>

                <div className="scale-110 md:scale-125">
                    <BitGroup
                        bits={bits}
                        onChange={toggleBit}
                        grouping="nibble" // Visually separate the two halves (nibbles)
                        showWeights={true}
                    />
                </div>

                <InputSlider
                    label="Slide to change value"
                    value={value}
                    min={0}
                    max={255}
                    onChange={setValue}
                    className="w-full max-w-md mt-4"
                />
            </div>

            {/* Bottom Section: The Interpretations */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* 1. As a Number */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
                    <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">As a Number</div>
                    <DataReadout
                        label="Decimal (Base 10)"
                        value={value}
                        color="text-purple-400"
                        size="lg"
                    />
                    <div className="flex flex-col gap-2">
                        <DataReadout
                            label="Hex (Base 16)"
                            value={"0x" + getHex(value)}
                            color="text-blue-400"
                            size="md"
                        />
                        <DataReadout
                            label="Binary (Base 2)"
                            value={getBinary(value)}
                            color="text-green-400"
                            size="sm"
                        />
                    </div>
                </div>

                {/* 2. As Text */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden">
                    <div className="text-gray-400 text-sm font-medium uppercase tracking-wider flex items-center gap-2">
                        <Type className="w-4 h-4" />
                        As Text (ASCII)
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center min-h-[100px]">
                        <div className={`
                            flex items-center justify-center transition-all duration-300
                            ${isSpecial ? 'bg-purple-500/20 px-4 py-2 rounded-xl border border-purple-500/40' : ''}
                        `}>
                            <span className={`
                                font-bold font-mono transition-all duration-300
                                ${isSpecial ? "text-2xl text-purple-300" : "text-6xl text-white"}
                            `}>
                                {asciiLabel}
                            </span>
                        </div>
                        <span className="text-xs text-gray-500 mt-4 font-mono">
                            Char Code: {value}
                        </span>
                    </div>

                    {/* Contextual Hint */}
                    <div className="text-xs text-center text-gray-400 border-t border-white/5 pt-3">
                        {value >= 65 && value <= 90 ? "Uppercase Letter" :
                            value >= 97 && value <= 122 ? "Lowercase Letter" :
                                value >= 48 && value <= 57 ? "Digit" :
                                    value < 32 ? "Control Code" :
                                        "Symbol / Special"}
                    </div>
                </div>

                {/* 3. As Color */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
                    <div className="text-gray-400 text-sm font-medium uppercase tracking-wider flex items-center gap-2">
                        <Palette className="w-4 h-4" />
                        As Intensity
                    </div>

                    <div className="flex-1 flex items-center gap-4">
                        <div
                            className="w-16 h-16 rounded-full border-2 border-white/20 shadow-inner transition-colors duration-100"
                            style={{ backgroundColor: `rgb(${value}, ${value}, ${value})` }}
                        />
                        <div className="flex flex-col gap-1 items-start">
                            <span className="text-sm text-gray-300">Grayscale Level</span>
                            <div className="h-2 w-24 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-white transition-all duration-100"
                                    style={{ width: `${(value / 255) * 100}%` }}
                                />
                            </div>
                            <span className="text-xs text-gray-500">{Math.round((value / 255) * 100)}% Brightness</span>
                        </div>
                    </div>
                    <div className="text-xs text-gray-400 border-t border-white/5 pt-3">
                        In an image file, 3 bytes define a pixel's color (Red, Green, Blue).
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            {...props}
            title="Byte"
            hierarchy={hierarchy || ["Core Concepts", "Data Fundamentals"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => setValue(97)}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            experiments={[
                "Find the letter 'A' (Decimal 65). Notice the bit pattern?",
                "Create the largest possible number (255) by turning all bits ON.",
                "Find the 'Space' character (Decimal 32).",
                "Try to make a perfect 50% gray color (approx 128)."
            ]}
        />
    );
}
