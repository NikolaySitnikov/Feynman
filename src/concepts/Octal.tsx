import { useState, useMemo } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { BitGroup } from '../components/common/BitGroup';
import { DataReadout } from '../components/common/DataReadout';
import { Hash } from 'lucide-react';

export function Octal({ hierarchy, ...props }: any) {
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
        const digits = [];
        for (let i = 0; i < 3; i++) {
            const start = i * 3;
            const val = (bits[start] ? 4 : 0) + (bits[start + 1] ? 2 : 0) + (bits[start + 2] ? 1 : 0);
            digits.push(val);
        }
        return digits;
    }, [bits]);

    const octalString = octalDigits.join('');
    const binaryString = bits.map(b => b ? '1' : '0').join('');
    // Formatted binary for display (spaced)
    const formattedBinary = `${binaryString.slice(0, 3)} ${binaryString.slice(3, 6)} ${binaryString.slice(6, 9)}`;

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                <span className="text-orange-400 font-bold">Octal</span> (Base-8) uses digits 0-7.
                It maps perfectly to groups of <span className="text-white font-bold">3 bits</span>.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Hash className="w-5 h-5 text-orange-400" />
                    The Power of 3
                </h3>
                <div className="flex flex-col gap-2 font-mono text-sm bg-black/30 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-4">
                        <span className="text-purple-400">111 (Binary)</span>
                        <span className="text-gray-600">→</span>
                        <span className="text-white">4 + 2 + 1</span>
                        <span className="text-gray-600">=</span>
                        <span className="text-orange-400 font-bold">7 (Octal)</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-purple-400">101 (Binary)</span>
                        <span className="text-gray-600">→</span>
                        <span className="text-white">4 + 0 + 1</span>
                        <span className="text-gray-600">=</span>
                        <span className="text-orange-400 font-bold">5 (Octal)</span>
                    </div>
                </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                <div className="space-y-2">
                    <h4 className="text-blue-400 font-bold text-sm uppercase tracking-wide">Real World Use: Unix Permissions</h4>
                    <p className="text-sm text-blue-200/80 leading-relaxed">
                        Ever seen <code className="bg-blue-500/20 px-1 rounded text-white">chmod 755</code>?
                        <br />
                        It sets file permissions using octal!
                        <ul className="list-disc list-inside mt-2 text-blue-100/80">
                            <li><strong className="text-orange-400">7</strong> (111) = Read, Write, Execute</li>
                            <li><strong className="text-orange-400">5</strong> (101) = Read, Execute</li>
                        </ul>
                    </p>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center gap-12 w-full max-w-3xl">
            {/* Value Readouts */}
            <div className="flex gap-4 md:gap-8 w-full justify-center">
                <DataReadout
                    label="Octal"
                    value={octalString}
                    color="text-orange-400"
                    size="xl"
                    width="fixed"
                />
                <DataReadout
                    label="Decimal"
                    value={decimalValue}
                    color="text-gray-400"
                    size="xl"
                    width="fixed"
                />
                <DataReadout
                    label="Binary"
                    value={formattedBinary}
                    color="text-purple-400"
                    fontMono={true}
                    size="xl"
                    width="fixed"
                />
            </div>

            {/* Interactive Groups */}
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
                {[0, 1, 2].map((groupIndex) => (
                    <div key={groupIndex} className="flex flex-col items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                        <div className="text-sm text-gray-400 uppercase tracking-wider font-bold">Digit {groupIndex + 1}</div>

                        <BitGroup
                            bits={bits.slice(groupIndex * 3, groupIndex * 3 + 3)}
                            onChange={(bitIndex) => toggleBit(groupIndex * 3 + bitIndex)}
                            grouping="none"
                            showWeights={true} // Shows 4, 2, 1 automatically if we don't offset?
                            // BitGroup calculates weight based on total length. 
                            // We need to trick it or pass specific weights?
                            // BitGroup: Math.pow(2, bits.length - 1 - index + weightOffset)
                            // Here bits.length is 3. So indices 0,1,2 give weights 4,2,1. Perfect!
                            color="orange"
                        />

                        <div className="text-3xl font-mono font-bold text-orange-400">
                            {octalDigits[groupIndex]}
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center text-gray-500 text-xs max-w-md">
                Each group of 3 bits forms one Octal digit independently.
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Octal (Base-8)"
            hierarchy={hierarchy || ["Core Concepts", "Number Systems"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => setBits(Array(9).fill(false))}
            // Pass the rest of the props (navProps from App)
            {...props}
            // Explicitly defined experiments are still local
            experiments={[
                "Make the number 777 (all bits ON). Decimal 511.",
                "Create 'chmod 755': 111 101 101.",
                "Clear just the middle group. See how others stay same."
            ]}
        />
    );
}
