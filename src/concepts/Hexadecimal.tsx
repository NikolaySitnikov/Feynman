import { useState } from 'react';
import { ConceptContainer } from '../components/ConceptContainer';
import { Hash } from 'lucide-react';

export function Hexadecimal({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    const [value, setValue] = useState<number>(255);

    const explanation = (
        <div className="space-y-6">
            <p>
                Binary is great for computers, but long strings of 1s and 0s are hard for humans to read.
                Enter <strong>Hexadecimal</strong> (or "Hex"), a base-16 number system.
            </p>
            <p>
                In Hex, we use digits 0-9 for values 0-9, and letters <strong>A-F</strong> for values 10-15.
                <br />
                <code className="bg-white/10 px-1.5 py-0.5 rounded mx-1 text-purple-300">A=10</code>,
                <code className="bg-white/10 px-1.5 py-0.5 rounded mx-1 text-purple-300">B=11</code>, ...,
                <code className="bg-white/10 px-1.5 py-0.5 rounded mx-1 text-purple-300">F=15</code>.
            </p>
            <div className="bg-purple-500/10 border-l-4 border-purple-500 p-4 rounded-r-lg">
                <h4 className="text-purple-300 font-bold mb-2 flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    Why Base-16?
                </h4>
                <p className="text-sm">
                    Hex is perfect for simplified binary because one Hex digit represents exactly **4 bits** (a nibble).
                    Two Hex digits represent exactly **8 bits** (1 byte).
                    Instead of writing <code className="text-xs">1111 1111</code>, you can just write <code className="text-xs">FF</code>.
                </p>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center justify-center h-full gap-12">
            {/* Input Control */}
            <div className="flex flex-col items-center gap-4">
                <label className="text-gray-400 text-sm uppercase tracking-wider font-bold">Adjust Value (0-255)</label>
                <input
                    type="range"
                    min="0"
                    max="255"
                    value={value}
                    onChange={(e) => setValue(parseInt(e.target.value))}
                    className="w-64 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
            </div>

            {/* Representations */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
                {/* Decimal */}
                <div className="bg-white/5 p-6 rounded-xl border border-white/10 flex flex-col items-center gap-2">
                    <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Decimal (Base-10)</span>
                    <span className="text-4xl font-mono font-bold text-white">{value}</span>
                </div>

                {/* Binary */}
                <div className="bg-white/5 p-6 rounded-xl border border-white/10 flex flex-col items-center gap-2">
                    <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Binary (Base-2)</span>
                    <span className="text-4xl font-mono font-bold text-blue-400">
                        {value.toString(2).padStart(8, '0').match(/.{1,4}/g)?.join(' ')}
                    </span>
                </div>

                {/* Hexadecimal */}
                <div className="bg-purple-500/10 p-6 rounded-xl border border-purple-500/30 flex flex-col items-center gap-2 relative overflow-hidden">

                    <span className="text-purple-400 text-xs font-bold uppercase tracking-widest">Hex (Base-16)</span>
                    <span className="text-4xl font-mono font-bold text-purple-300">
                        0x{value.toString(16).toUpperCase().padStart(2, '0')}
                    </span>
                </div>
            </div>

            <div className="text-center text-gray-400 text-sm max-w-md">
                Slide to see how 8 bits (one byte) map perfectly to exactly two hexadecimal digits.
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Hexadecimal"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ id: "binary-numbers", label: "Binary Numbers" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => setValue(0)}
            experiments={[
                "Set the value to 255. Notice it is FF in Hex.",
                "Find the Hex value for decimal 10.",
                "Find the Hex value for decimal 16."
            ]}
        />
    );
}
