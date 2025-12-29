import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { BitGroup } from '../components/common/BitGroup';
import { DataReadout } from '../components/common/DataReadout';
import { InputSlider } from '../components/common/InputSlider';
import { Hash } from 'lucide-react';

export function Hexadecimal() {
    const [value, setValue] = useState<number>(255);

    // Convert to bits for the BitGroup visualization
    // We want 8 bits.
    const bits = Array.from({ length: 8 }, (_, i) => {
        // High bit at index 0
        return ((value >> (7 - i)) & 1) === 1;
    });

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                Binary is great for computers, but long strings of 1s and 0s are hard for humans to read.
                Enter <span className="text-purple-400 font-bold">Hexadecimal</span> (or "Hex"), a base-16 number system.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Hash className="w-5 h-5 text-purple-400" />
                    The A-F Extension
                </h3>
                <p className="text-gray-300 mb-4 text-sm">
                    In Hex, we use digits 0-9 for values 0-9, and letters <span className="text-purple-400 font-bold">A-F</span> for values 10-15.
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="bg-purple-900/40 text-purple-200 px-2 py-1 rounded border border-purple-500/30">A = 10</span>
                    <span className="bg-purple-900/40 text-purple-200 px-2 py-1 rounded border border-purple-500/30">B = 11</span>
                    <span className="bg-purple-900/40 text-purple-200 px-2 py-1 rounded border border-purple-500/30">C = 12</span>
                    <span className="bg-purple-900/40 text-purple-200 px-2 py-1 rounded border border-purple-500/30">D = 13</span>
                    <span className="bg-purple-900/40 text-purple-200 px-2 py-1 rounded border border-purple-500/30">E = 14</span>
                    <span className="bg-purple-900/40 text-purple-200 px-2 py-1 rounded border border-purple-500/30">F = 15</span>
                </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                <h4 className="text-blue-400 font-bold mb-2 text-sm uppercase tracking-wide">Why Base-16?</h4>
                <p className="text-sm text-blue-200/80 leading-relaxed">
                    Hex is perfect for simplified binary because one Hex digit represents exactly <span className="text-white font-bold">4 bits</span> (a nibble).
                    Two Hex digits represent exactly <span className="text-white font-bold">8 bits</span> (1 byte).
                </p>
                <div className="mt-3 font-mono text-xs flex gap-4 text-gray-400 bg-black/30 p-2 rounded">
                    <span>1111 1111 (Binary)</span>
                    <span className="text-gray-600">→</span>
                    <span className="text-purple-400 font-bold">FF (Hex)</span>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center gap-12 w-full max-w-2xl">
            {/* Controls */}
            <div className="w-full">
                <InputSlider
                    label="Value (0-255)"
                    value={value}
                    onChange={setValue}
                    min={0}
                    max={255}
                />
            </div>

            {/* Visuals */}
            <div className="flex flex-col items-center gap-8 w-full">
                {/* Bit Visualization (Read Only) */}
                <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Underlying Bits</span>
                    <BitGroup
                        bits={bits}
                        grouping="nibble"
                        showWeights={false}
                        isReadOnly={true}
                        size="sm"
                        color="purple"
                    />
                </div>

                {/* Readouts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                    <DataReadout
                        label="Decimal"
                        value={value}
                        color="text-gray-300"
                        size="lg"
                    />
                    <DataReadout
                        label="Hexadecimal"
                        value={`0x${value.toString(16).toUpperCase().padStart(2, '0')}`}
                        color="text-purple-400"
                        highlight={true}
                        size="lg"
                    />
                    <DataReadout
                        label="Binary"
                        value={value.toString(2).padStart(8, '0').match(/.{1,4}/g)?.join(' ') || ''}
                        color="text-blue-400"
                        fontMono={true}
                        size="lg"
                    />
                </div>
            </div>

            <div className="text-center text-gray-500 text-xs max-w-md">
                Notice how the 8 bits are split into two groups of 4. Each group corresponds to one Hex digit.
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Hexadecimal"
            hierarchy={["Core Concepts", "Number Systems"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => setValue(0)}
            prevConcept={{ id: 'binary-numbers', label: 'Binary Numbers' }}
            nextConcept={{ id: 'octal', label: 'Octal' }}
            experiments={[
                "Set the value to 255. Notice it is FF in Hex.",
                "Find the Hex value for decimal 10 (0xA).",
                "Find the Hex value for decimal 16 (0x10)."
            ]}
        />
    );
}
