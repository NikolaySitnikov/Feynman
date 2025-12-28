import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Power } from 'lucide-react';

export function Octal({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    // 9 bits to show 3 Octal digits (3 groups of 3)
    const [bits, setBits] = useState<boolean[]>(Array(9).fill(false));

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    const decimalValue = useMemo(() => {
        return bits.reduce((acc, bit, index) => {
            return acc + (bit ? Math.pow(2, 8 - index) : 0);
        }, 0);
    }, [bits]);

    // Calculate Octal Digits (each group of 3 bits)
    const octalDigits = useMemo(() => {
        const d1 = (bits[0] ? 4 : 0) + (bits[1] ? 2 : 0) + (bits[2] ? 1 : 0);
        const d2 = (bits[3] ? 4 : 0) + (bits[4] ? 2 : 0) + (bits[5] ? 1 : 0);
        const d3 = (bits[6] ? 4 : 0) + (bits[7] ? 2 : 0) + (bits[8] ? 1 : 0);
        return [d1, d2, d3];
    }, [bits]);

    const octalString = octalDigits.join('');
    const binaryString = bits.map(b => b ? '1' : '0').join('');

    // Formatted binary for display (spaced)
    const formattedBinary = `${binaryString.slice(0, 3)} ${binaryString.slice(3, 6)} ${binaryString.slice(6, 9)}`;

    const explanation = (
        <div className="space-y-6">
            <p>
                <strong>Octal</strong> (Base-8) is a number system that uses digits 0 through 7.
                It was very popular in early computing (like PDP-8 and Unix systems) because it maps perfectly to <strong>3 bits</strong>.
            </p>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 font-mono text-center">
                <span className="text-purple-400">111</span> (Binary) = <span className="text-orange-400">7</span> (Octal)
            </div>
            <p>
                Computers often group bits in 3s for Octal.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-2">
                <li>Binary <code className="text-purple-300">101</code> = 4 + 0 + 1 = <strong>5</strong></li>
                <li>Binary <code className="text-purple-300">010</code> = 0 + 2 + 0 = <strong>2</strong></li>
            </ul>
            <p>
                In Unix/Linux file permissions, Octal is still King!
                <br />
                <code className="bg-white/10 px-1 rounded">chmod 755</code> actually means:
                <br />
                User: <strong>7</strong> (111 = rwx), Group: <strong>5</strong> (101 = r-x), Others: <strong>5</strong> (101 = r-x).
            </p>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center justify-center h-full gap-10">

            {/* Readout Grid */}
            <div className="flex flex-wrap items-stretch justify-center gap-4 w-full">
                <Readout label="Octal" value={octalString} color="text-orange-400" />
                <Readout label="Decimal" value={decimalValue} color="text-gray-400" />
                <Readout label="Binary" value={formattedBinary} color="text-purple-400" wide={true} />
            </div>

            {/* Groups of Bits */}
            <div className="flex justify-center gap-8 lg:gap-12 w-full max-w-5xl px-2">
                {[0, 1, 2].map((groupIndex) => (
                    <div key={groupIndex} className="flex flex-col items-center gap-4">
                        <div className="text-orange-400 font-bold text-2xl font-mono">
                            {octalDigits[groupIndex]}
                        </div>
                        <div className="flex gap-1 bg-white/5 p-2 rounded-xl border border-white/10">
                            {[0, 1, 2].map((bitOffset) => {
                                const index = groupIndex * 3 + bitOffset;
                                const weight = Math.pow(2, 2 - bitOffset); // 4, 2, 1
                                const isOn = bits[index];
                                return (
                                    <motion.button
                                        key={index}
                                        layout
                                        onClick={() => toggleBit(index)}
                                        className={`
                                            relative w-10 h-20 rounded-lg flex flex-col items-center justify-between p-1 border transition-all duration-200
                                            ${isOn
                                                ? 'bg-purple-600 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                                                : 'bg-gray-800 border-gray-700 hover:border-gray-500'
                                            }
                                        `}
                                    >
                                        <div className={`w-1.5 h-1.5 rounded-full ${isOn ? 'bg-white shadow-[0_0_5px_white]' : 'bg-black/50'}`} />
                                        <Power className={`w-4 h-4 ${isOn ? 'text-white' : 'text-gray-600'}`} />
                                        <span className="text-[10px] text-white/40 mb-1">{weight}</span>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-sm text-gray-500 font-mono">
                Click bits to form Octal digits (0-7)
            </div>

        </div>
    );

    return (
        <ConceptContainer
            title="Octal (Base-8)"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ label: "Binary Numbers", id: "binary-numbers" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => setBits(Array(9).fill(false))}
            experiments={[
                "Make the number 777 (all bits ON). What is it in Decimal?",
                "Create the 'chmod 755' pattern: 111 101 101.",
                "Notice how each group acts like a mini 3-bit binary number."
            ]}
        />
    );
}

function Readout({ label, value, color, font = "text-2xl", wide = false }: { label: string, value: string | number, color: string, font?: string, wide?: boolean }) {
    return (
        <div className={`bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col items-center justify-between ${wide ? 'min-w-[140px]' : 'min-w-[80px]'}`}>
            <div className={`font-mono font-bold ${color} ${font} max-w-full transition-all text-center leading-tight whitespace-nowrap`}>
                {value}
            </div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">{label}</div>
        </div>
    );
}
