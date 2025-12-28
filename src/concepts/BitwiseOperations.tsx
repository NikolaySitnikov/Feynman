import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Operation = 'AND' | 'OR' | 'XOR' | 'NOT' | 'LSHIFT' | 'RSHIFT';

export function BitwiseOperations({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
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
            return acc + (bit ? Math.pow(2, 7 - index) : 0); // Big-endian visual (MSB left)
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
            case 'NOT': res = ~valA; break; // Note: JS bitwise NOT is 32-bit signed
            case 'LSHIFT': res = valA << shiftAmount; break;
            case 'RSHIFT': res = valA >> shiftAmount; break;
        }

        // Mask to 8 bits (unsigned) because JS bitwise ops are signed 32-bit integers
        // checks: ~0 (00000000) -> -1 (11111111...) -> & 0xFF -> 255 (11111111)
        return numberToBits(res & 0xFF);
    }, [inputA, inputB, operation, shiftAmount]);

    // UI Helpers
    const isUnary = ['NOT', 'LSHIFT', 'RSHIFT'].includes(operation);
    const isShift = ['LSHIFT', 'RSHIFT'].includes(operation);

    // Explanation Content
    const explanation = (
        <div className="space-y-6">
            <p className="text-lg">
                Computers process everything as bits (0s and 1s). <strong>Bitwise operations</strong> allow us to manipulate these individual bits directly, which is extremely fast and efficient.
            </p>

            <div className="space-y-4">
                <div
                    onClick={() => setOperation('AND')}
                    className={`p-4 rounded-lg border border-purple-500/20 bg-purple-500/5 transition-all cursor-pointer hover:bg-purple-500/10 ${operation === 'AND' ? 'ring-1 ring-purple-500' : ''}`}
                >
                    <h4 className="font-bold text-purple-300 mb-1">AND (&)</h4>
                    <p className="text-sm text-gray-400">Result is 1 only if <strong>BOTH</strong> bits are 1.</p>
                </div>
                <div
                    onClick={() => setOperation('OR')}
                    className={`p-4 rounded-lg border border-blue-500/20 bg-blue-500/5 transition-all cursor-pointer hover:bg-blue-500/10 ${operation === 'OR' ? 'ring-1 ring-blue-500' : ''}`}
                >
                    <h4 className="font-bold text-blue-300 mb-1">OR (|)</h4>
                    <p className="text-sm text-gray-400">Result is 1 if <strong>AT LEAST ONE</strong> bit is 1.</p>
                </div>
                <div
                    onClick={() => setOperation('XOR')}
                    className={`p-4 rounded-lg border border-pink-500/20 bg-pink-500/5 transition-all cursor-pointer hover:bg-pink-500/10 ${operation === 'XOR' ? 'ring-1 ring-pink-500' : ''}`}
                >
                    <h4 className="font-bold text-pink-300 mb-1">XOR (^)</h4>
                    <p className="text-sm text-gray-400">Result is 1 if bits are <strong>DIFFERENT</strong>.</p>
                </div>
                <div
                    onClick={() => setOperation('NOT')}
                    className={`p-4 rounded-lg border border-red-500/20 bg-red-500/5 transition-all cursor-pointer hover:bg-red-500/10 ${operation === 'NOT' ? 'ring-1 ring-red-500' : ''}`}
                >
                    <h4 className="font-bold text-red-300 mb-1">NOT (~)</h4>
                    <p className="text-sm text-gray-400">Inverts every bit (0 becomes 1, 1 becomes 0).</p>
                </div>
                <div
                    onClick={() => setOperation('LSHIFT')}
                    className={`p-4 rounded-lg border border-green-500/20 bg-green-500/5 transition-all cursor-pointer hover:bg-green-500/10 ${isShift ? 'ring-1 ring-green-500' : ''}`}
                >
                    <h4 className="font-bold text-green-300 mb-1">Bit Shifts ({`<<`}, {`>>`})</h4>
                    <p className="text-sm text-gray-400">Moves bits left or right, filling empty spaces with 0s.</p>
                </div>
            </div>

            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                <h4 className="text-yellow-300 font-bold mb-2">Why use them?</h4>
                <p className="text-sm text-gray-300">
                    Bitwise ops are used for low-level programming, permissions systems (flags), compression, cryptography, and optimizing math (shifting left is multiplying by 2!).
                </p>
            </div>
        </div>
    );

    const renderBitRow = (bits: boolean[], label: string, color: string, onChange?: (index: number) => void) => (
        <div className="flex flex-col items-center gap-2">
            <div className="flex justify-between w-full px-1 mb-1">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{label}</span>
                <span className="text-xs font-mono text-gray-400">{bitsToNumber(bits)} (0x{bitsToNumber(bits).toString(16).toUpperCase().padStart(2, '0')})</span>
            </div>
            <div className="flex gap-1.5 sm:gap-2">
                {bits.map((isOn, idx) => (
                    <motion.button
                        key={idx}
                        layout
                        onClick={() => onChange && onChange(idx)}
                        disabled={!onChange}
                        whileHover={onChange ? { scale: 1.05 } : {}}
                        whileTap={onChange ? { scale: 0.95 } : {}}
                        className={`
                            w-8 h-12 sm:w-10 sm:h-14 rounded-md flex items-center justify-center border transition-all relative
                            ${isOn
                                ? `bg-${color}-500/20 border-${color}-500 text-${color}-400 shadow-[0_0_10px_rgba(255,255,255,0.1)]`
                                : 'bg-black/40 border-white/5 text-gray-700'
                            }
                            ${!onChange ? 'cursor-default' : 'cursor-pointer hover:border-white/30'}
                        `}
                    >
                        <span className="font-mono text-lg font-bold">{isOn ? '1' : '0'}</span>
                        <div className={`absolute bottom-1 w-1 h-1 rounded-full ${isOn ? `bg-${color}-400` : 'bg-transparent'}`} />
                    </motion.button>
                ))}
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center w-full gap-8">
            {/* Operation Selector */}
            <div className="flex flex-wrap justify-center gap-2 w-full px-4">
                {(['AND', 'OR', 'XOR', 'NOT', 'LSHIFT', 'RSHIFT'] as Operation[]).map((op) => (
                    <button
                        key={op}
                        onClick={() => setOperation(op)}
                        className={`
                            px-4 py-2 rounded-lg text-sm font-bold tracking-wider transition-all border
                            ${operation === op
                                ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                                : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white'
                            }
                        `}
                    >
                        {op}
                    </button>
                ))}
            </div>

            {/* Calculator Interface */}
            <div className="flex flex-col gap-6 w-full max-w-lg p-6 bg-black/20 rounded-xl border border-white/5">

                {/* Input A */}
                {renderBitRow(inputA, "Input A", "purple", (idx) => toggleBit(setInputA, inputA, idx))}

                {/* Operator Symbol or Middle Section */}
                <div className="flex items-center justify-center py-2 relative h-12">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-gray-600">
                            {operation === 'AND' && '&'}
                            {operation === 'OR' && '|'}
                            {operation === 'XOR' && '^'}
                            {operation === 'NOT' && '~'}
                            {operation === 'LSHIFT' && '<<'}
                            {operation === 'RSHIFT' && '>>'}
                        </span>
                    </div>

                    {/* Shift Controls */}
                    {isShift && (
                        <div className="absolute right-0 flex items-center gap-3 bg-white/5 px-3 py-1 rounded-lg border border-white/10">
                            <span className="text-xs text-gray-400 uppercase">Shift by</span>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setShiftAmount(Math.max(1, shiftAmount - 1))}
                                    className="p-1 hover:text-white text-gray-400"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </button>
                                <span className="font-mono font-bold w-4 text-center">{shiftAmount}</span>
                                <button
                                    onClick={() => setShiftAmount(Math.min(7, shiftAmount + 1))}
                                    className="p-1 hover:text-white text-gray-400"
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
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
                            className="overflow-hidden py-2 px-1" // Added padding to prevent hover scale clipping
                        >
                            {renderBitRow(inputB, "Input B", "blue", (idx) => toggleBit(setInputB, inputB, idx))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Divider */}
                <div className="h-px bg-white/10 w-full" />

                {/* Result */}
                {renderBitRow(resultBits, "Result", "green")}
            </div>

            <div className="text-xs text-gray-500 max-w-md text-center">
                Click the bits in Input A {(!isUnary) && "and Input B"} to toggle them.
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Bitwise Operations"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ label: "Binary Numbers", id: "binary-numbers" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => {
                setInputA(Array(8).fill(false));
                setInputB(Array(8).fill(false));
                setOperation('AND');
                setShiftAmount(1);
            }}
            experiments={[
                "Set Input A to 255 (all 1s) and try the AND operation with any Input B.",
                "Use XOR with the same values for A and B. What happens?",
                "Use Left Shift on the number 1. Watch how the 1 travels exactly like a power of 2 (1, 2, 4, 8...)."
            ]}
        />
    );
} 
