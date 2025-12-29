import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { BitGroup } from '../components/common/BitGroup';
import { DataReadout } from '../components/common/DataReadout';
import { InputSlider } from '../components/common/InputSlider';
import { AlertCircle, ChevronRight, Layers } from 'lucide-react';

export function Byte() {
    // We store the byte as a number 0-255 for simpler state handling
    const [value, setValue] = useState(170); // Default pattern: 10101010

    // Helper to get bit array from number
    const getBits = (val: number) => {
        return Array.from({ length: 8 }, (_, i) => !!((val >> (7 - i)) & 1));
    };

    const bits = getBits(value);

    const toggleBit = (index: number) => {
        // Index is 0 (MSB) to 7 (LSB)
        const bitValue = Math.pow(2, 7 - index);
        const isSet = (value & bitValue) !== 0;

        if (isSet) {
            setValue(value - bitValue);
        } else {
            setValue(value + bitValue);
        }
    };

    const getHex = (v: number) => v.toString(16).toUpperCase().padStart(2, '0');
    const getBinary = (v: number) => v.toString(2).padStart(8, '0');
    const getAscii = (v: number) => {
        if (v < 32) return 'Control';
        if (v > 126) return 'Extended';
        return String.fromCharCode(v);
    };

    // Explanation
    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                A <span className="text-purple-400 font-bold">Byte</span> is a group of <span className="text-white font-bold">8 bits</span>.
                It's the standard unit for "chunks" of data in computing.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-400" />
                    How Big is a Byte?
                </h3>
                <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-purple-500 mt-1" />
                        <span>Can represent <strong className="text-white">256</strong> different values (0 to 255).</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-purple-500 mt-1" />
                        <span>Often used to store a single text character (e.g., 'A', '!', '7').</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-purple-500 mt-1" />
                        <span>Two hexadecimal digits (e.g., FF) perfectly fit in one byte.</span>
                    </li>
                </ul>
            </div>

            <div className="flex gap-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <AlertCircle className="w-6 h-6 text-blue-500 flex-shrink-0" />
                <div className="space-y-1">
                    <h4 className="text-blue-500 font-bold text-sm uppercase tracking-wide">Fun Fact</h4>
                    <p className="text-sm text-blue-200/80 leading-relaxed">
                        Why 8 bits? Early computers used 4-bit, 6-bit, and even 9-bit groups.
                        The 8-bit byte became standard in the 1960s with the IBM System/360 and has stuck ever since!
                    </p>
                </div>
            </div>
        </div>
    );

    // Visualization
    const visualization = (
        <div className="flex flex-col items-center gap-10 w-full">
            {/* Bit Group */}
            <div className="w-full flex justify-center scale-90 md:scale-100">
                <BitGroup
                    bits={bits}
                    onChange={toggleBit}
                    grouping="nibble"
                    showWeights={true}
                />
            </div>

            {/* Slider Control */}
            <div className="w-full max-w-md bg-white/5 border border-white/10 p-6 rounded-2xl">
                <InputSlider
                    label="Adjust Integer Value"
                    value={value}
                    min={0}
                    max={255}
                    onChange={setValue}
                />
            </div>

            {/* Readouts Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                <DataReadout
                    label="Decimal"
                    value={value}
                    color="text-purple-400"
                    showCopy
                />
                <DataReadout
                    label="Hexadecimal"
                    value={`0x${getHex(value)}`}
                    color="text-blue-400"
                    showCopy
                />
                <DataReadout
                    label="Binary"
                    value={getBinary(value)}
                    color="text-green-400"
                    size="md"
                    className="col-span-2 md:col-span-1" // Span 2 on mobile
                    showCopy
                />
                <DataReadout
                    label="ASCII"
                    value={`'${getAscii(value)}'`}
                    color="text-yellow-400"
                    className="col-span-2 md:col-span-1"
                />
            </div>

            {/* Color preview visualization */}
            <div className="flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-white/10">
                <div
                    className="w-12 h-12 rounded-lg border border-white/20 shadow-lg transition-colors"
                    style={{ backgroundColor: `rgb(${value}, ${value}, ${value})` }}
                />
                <div className="text-sm text-gray-400">
                    If this byte represented a grayscale color...
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="The Byte"
            hierarchy={["Core Concepts", "Data Fundamentals"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => setValue(0)}
            prerequisites={[{ id: 'bit', label: 'The Bit' }]}
            prevConcept={{ id: 'bit', label: 'The Bit' }}
            nextConcept={{ id: 'binary-numbers', label: 'Binary Numbers' }}
            experiments={[
                "Set all bits to 1 (255) to see the max value.",
                "Find 'A' in ASCII (Decimal 65).",
                "See how '0x0F' looks in binary (0000 1111)."
            ]}
        />
    );
}
