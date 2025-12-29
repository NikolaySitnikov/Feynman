import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { BitGroup } from '../components/common/BitGroup';
import { DataReadout } from '../components/common/DataReadout';
import { AlertCircle, Calculator } from 'lucide-react';

export function TwosComplement() {
    // 8-bit signed integer
    const [bits, setBits] = useState(Array(8).fill(false));

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    // Calculate Unsigned Value (just standard binary)
    const unsignedValue = bits.reduce((acc, isOn, index) => {
        return acc + (isOn ? Math.pow(2, 7 - index) : 0);
    }, 0);

    // Calculate Signed Value (Two's Complement)
    // MSB (index 0) has negative weight: -128
    const signedValue = (bits[0] ? -128 : 0) + bits.slice(1).reduce((acc, isOn, index) => {
        return acc + (isOn ? Math.pow(2, 6 - index) : 0);
    }, 0);

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                Computers need a way to represent <span className="text-red-400 font-bold">negative numbers</span>.
                The standard method is called <span className="text-white font-bold">Two's Complement</span>.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-purple-400" />
                    The Trick: Negative Weight
                </h3>
                <p className="text-gray-300 mb-4 text-sm">
                    In standard binary, the leftmost bit (MSB) is worth <strong>128</strong>.
                    In Two's Complement, the leftmost bit becomes the <span className="text-red-400 font-bold">Sign Bit</span> and is worth <strong>-128</strong>.
                </p>
                <div className="flex flex-col gap-2 mt-2 font-mono text-sm bg-black/30 p-3 rounded-lg border border-white/5">
                    <div className="flex justify-between text-gray-400 border-b border-white/10 pb-1 mb-1">
                        <span>Bit 7 (MSB)</span>
                        <span>Bits 0-6</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-red-400 font-bold">-128</span>
                        <span className="text-green-400 font-bold">+64, +32, ..., +1</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-2 italic">
                        This allows us to represent numbers from -128 to 127 using the same 8 bits!
                    </div>
                </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                        <h4 className="text-blue-500 font-bold text-sm uppercase tracking-wide">Inverting Sign</h4>
                        <p className="text-sm text-blue-200/80 leading-relaxed">
                            To flip a number's sign (e.g. 5 to -5):
                            <ol className="list-decimal list-inside ml-1 mt-1 text-white/80">
                                <li>Invert all bits (0 becomes 1, 1 becomes 0)</li>
                                <li>Add 1 to the result</li>
                            </ol>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center gap-12 w-full">
            {/* Bit Group */}
            <div className="flex flex-col items-center gap-2 w-full">
                <div className="flex justify-between w-full max-w-[340px] md:max-w-[420px] px-2 text-xs font-bold uppercase tracking-widest mb-1">
                    <span className="text-red-400">Sign Bit (-128)</span>
                    <span className="text-gray-500">Value Bits</span>
                </div>

                <div className="flex justify-center w-full scale-90 md:scale-100">
                    <BitGroup
                        bits={bits}
                        onChange={toggleBit}
                        grouping="byte"
                        showWeights={true}
                        // Use a function to color the MSB differently
                        color={(index) => index === 0 ? 'red' : 'purple'}
                        // Hacky way to show -128 for first bit weight
                        weightOffset={0}
                    />
                </div>
            </div>

            {/* Equation */}
            <div className="w-full max-w-lg bg-black/40 rounded-xl p-6 border border-white/10 flex flex-col items-center gap-4">
                <div className="text-xs text-gray-500 uppercase tracking-widest">Calculation</div>
                <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 font-mono text-sm md:text-lg">
                    <span className={`${bits[0] ? 'text-red-400 font-bold' : 'text-gray-600'}`}>
                        ({bits[0] ? '1' : '0'} × -128)
                    </span>
                    <span className="text-gray-600">+</span>
                    <span className="text-purple-300">
                        (Rest of bits)
                    </span>
                    <span className="text-white mx-2">=</span>
                    <span className={`text-2xl font-bold ${signedValue < 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {signedValue}
                    </span>
                </div>
            </div>

            {/* Readouts */}
            <div className="flex gap-6 w-full justify-center">
                <DataReadout
                    label="Signed Value"
                    value={signedValue}
                    color={signedValue < 0 ? 'text-red-400' : 'text-green-400'}
                    size="xl"
                    width="fixed"
                />
                <DataReadout
                    label="Unsigned Value"
                    value={unsignedValue}
                    color="text-gray-400"
                    size="xl"
                    width="fixed"
                />
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Two's Complement"
            hierarchy={["Core Concepts", "Signed Integers"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => setBits(Array(8).fill(false))}
            prevConcept={{ id: 'binary-numbers', label: 'Binary Numbers' }}
            nextConcept={{ id: 'floating-point', label: 'Floating Point' }}
            experiments={[
                "Turn on ONLY the leftmost bit. The value becomes -128.",
                "Turn on ALL bits. The value becomes -1.",
                "Make the number 1 (00000001). Then find -1 (11111111)."
            ]}
        />
    );
}
