import { useState, useMemo } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { BitGroup } from '../components/common/BitGroup';
import { InputSlider } from '../components/common/InputSlider';
import { SegmentedControl } from '../components/common/SegmentedControl';
import { AnimatePresence, motion } from 'framer-motion';

type Operation = 'AND' | 'OR' | 'XOR' | 'NOT' | 'LSHIFT' | 'RSHIFT';

export function BitwiseOperations() {
    // State
    const [inputA, setInputA] = useState<boolean[]>(Array(8).fill(false)); // 8 bits
    const [inputB, setInputB] = useState<boolean[]>(Array(8).fill(false)); // 8 bits
    const [operation, setOperation] = useState<Operation>('AND');
    const [shiftAmount, setShiftAmount] = useState<number>(1);

    // Helpers
    const toggleBit = (setter: React.Dispatch<React.SetStateAction<boolean[]>>, current: boolean[], index: number) => {
        const newBits = [...current];
        newBits[index] = !newBits[index];
        setter(newBits);
    };

    const bitsToNumber = (bits: boolean[]) => {
        return bits.reduce((acc, bit, index) => {
            return acc + (bit ? Math.pow(2, 7 - index) : 0);
        }, 0);
    };

    const numberToBits = (num: number): boolean[] => {
        const bits = [];
        for (let i = 7; i >= 0; i--) {
            bits.push(((num >> i) & 1) === 1);
        }
        return bits;
    };

    // Logic
    const resultBits = useMemo(() => {
        const valA = bitsToNumber(inputA);
        const valB = bitsToNumber(inputB);
        let res = 0;

        switch (operation) {
            case 'AND': res = valA & valB; break;
            case 'OR': res = valA | valB; break;
            case 'XOR': res = valA ^ valB; break;
            case 'NOT': res = ~valA; break;
            case 'LSHIFT': res = valA << shiftAmount; break;
            case 'RSHIFT': res = valA >> shiftAmount; break;
        }

        // Mask to 8 bits
        return numberToBits(res & 0xFF);
    }, [inputA, inputB, operation, shiftAmount]);

    const isUnary = ['NOT', 'LSHIFT', 'RSHIFT'].includes(operation);
    const isShift = ['LSHIFT', 'RSHIFT'].includes(operation);

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                <span className="text-purple-400 font-bold">Bitwise operations</span> manipulate individual bits directly.
                They are the fundamental building blocks of CPU logic.
            </p>

            <div className="space-y-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <h4 className="font-bold text-white mb-2">Selected Operation: {operation}</h4>
                    <p className="text-sm text-gray-400">
                        {operation === 'AND' && "Result is 1 only if BOTH bits are 1."}
                        {operation === 'OR' && "Result is 1 if AT LEAST ONE bit is 1."}
                        {operation === 'XOR' && "Result is 1 if bits are DIFFERENT."}
                        {operation === 'NOT' && "Inverts every bit (0 -> 1, 1 -> 0)."}
                        {operation === 'LSHIFT' && "Moves all bits to the left, multiplying by powers of 2."}
                        {operation === 'RSHIFT' && "Moves all bits to the right, dividing by powers of 2."}
                    </p>
                </div>
            </div>

            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                <h4 className="text-yellow-400 font-bold mb-2 text-sm uppercase">Why use them?</h4>
                <p className="text-sm text-yellow-100/80 leading-relaxed">
                    Used for permissions (flags), cryptography, compression, and high-performance math.
                </p>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center gap-12 w-full max-w-2xl">
            {/* Operation Selector */}
            <SegmentedControl
                options={[
                    { value: 'AND', label: 'AND' },
                    { value: 'OR', label: 'OR' },
                    { value: 'XOR', label: 'XOR' },
                    { value: 'NOT', label: 'NOT' },
                    { value: 'LSHIFT', label: '<<' },
                    { value: 'RSHIFT', label: '>>' },
                ]}
                value={operation}
                onChange={(val) => setOperation(val as Operation)}
                className="w-full max-w-md"
            />

            <div className="flex flex-col gap-8 w-full bg-black/20 p-6 rounded-2xl border border-white/5">

                {/* Input A */}
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-end px-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-purple-400">Input A</span>
                        <span className="font-mono text-gray-400">{bitsToNumber(inputA)}</span>
                    </div>
                    <BitGroup
                        bits={inputA}
                        onChange={(i) => toggleBit(setInputA, inputA, i)}
                        color="purple"
                        size="sm"
                    />
                </div>

                {/* Operator / Shift Control */}
                <div className="flex items-center justify-center relative h-8">
                    <span className="text-2xl font-bold text-gray-600">
                        {operation === 'AND' && '&'}
                        {operation === 'OR' && '|'}
                        {operation === 'XOR' && '^'}
                        {operation === 'NOT' && '~'}
                        {operation === 'LSHIFT' && '<<'}
                        {operation === 'RSHIFT' && '>>'}
                    </span>

                    {isShift && (
                        <div className="absolute right-0 w-32">
                            <InputSlider
                                label="Shift Amount"
                                value={shiftAmount}
                                onChange={setShiftAmount}
                                min={1}
                                max={7}
                            />
                        </div>
                    )}
                </div>

                {/* Input B (Conditional) */}
                <AnimatePresence>
                    {!isUnary && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="flex flex-col gap-2 pt-2">
                                <div className="flex justify-between items-end px-2">
                                    <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Input B</span>
                                    <span className="font-mono text-gray-400">{bitsToNumber(inputB)}</span>
                                </div>
                                <BitGroup
                                    bits={inputB}
                                    onChange={(i) => toggleBit(setInputB, inputB, i)}
                                    color="blue"
                                    size="sm"
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Divider */}
                <div className="h-px bg-white/10 w-full" />

                {/* Result */}
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-end px-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-green-400">Result</span>
                        <span className="font-mono text-white font-bold">{bitsToNumber(resultBits)}</span>
                    </div>
                    <BitGroup
                        bits={resultBits}
                        isReadOnly={true}
                        color="green"
                        size="md"
                    />
                </div>

            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Bitwise Operations"
            hierarchy={["Core Concepts", "Logic Gates"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => {
                setInputA(Array(8).fill(false));
                setInputB(Array(8).fill(false));
                setOperation('AND');
                setShiftAmount(1);
            }}
            prevConcept={{ id: 'floating-point', label: 'Floating Point' }}
            nextConcept={{ id: 'bit-masking', label: 'Bit Masking' }}
            experiments={[
                "Set Input A to 255 (all 1s) and try AND with any Input B.",
                "Use XOR with the same values for A and B. Result is always 0.",
                "Use Left Shift on 1 (00000001). It doubles the value each step (2, 4, 8...)."
            ]}
        />
    );
}
