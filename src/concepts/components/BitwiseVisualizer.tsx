import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, ArrowRight, ArrowLeft, RefreshCw, Zap, Shield, Wand2 } from 'lucide-react';

type Operation = 'AND' | 'OR' | 'XOR' | 'NOT' | 'LSHIFT' | 'RSHIFT';

interface VisualizerProps {
    onOperationChange?: (op: Operation) => void;
}

export default function BitwiseVisualizer({ onOperationChange }: VisualizerProps) {
    const [rowA, setRowA] = useState<number>(0b10101100);
    const [rowB, setRowB] = useState<number>(0b00110011);
    const [operation, setOperation] = useState<Operation>('AND');
    const [result, setResult] = useState<number>(0);
    const [hoverBit, setHoverBit] = useState<{ row: 'A' | 'B' | 'R', index: number } | null>(null);

    // Calculate result
    useEffect(() => {
        let res = 0;
        switch (operation) {
            case 'AND': res = rowA & rowB; break;
            case 'OR': res = rowA | rowB; break;
            case 'XOR': res = rowA ^ rowB; break;
            case 'NOT': res = ~rowA & 0xFF; break; // Mask to 8 bits
            case 'LSHIFT': res = (rowA << 1) & 0xFF; break;
            case 'RSHIFT': res = rowA >> 1; break;
        }
        setResult(res);
        if (onOperationChange) onOperationChange(operation);
    }, [rowA, rowB, operation, onOperationChange]);

    const toggleBit = (row: 'A' | 'B', index: number) => {
        const mask = 1 << index;
        if (row === 'A') setRowA(prev => prev ^ mask);
        if (row === 'B') setRowB(prev => prev ^ mask);
    };

    const getBit = (value: number, index: number) => (value >> index) & 1;

    const BitBox = ({ bit, index, row, isResult = false, isInput = false }: { bit: number, index: number, row: 'A' | 'B' | 'R', isResult?: boolean, isInput?: boolean }) => {
        const isActive = bit === 1;
        const isHovered = hoverBit?.row === row && hoverBit?.index === index;

        // Determine column highlight based on operation
        const isColumnActive = hoverBit && hoverBit.index === index && !['LSHIFT', 'RSHIFT'].includes(operation);

        // Special highlighting for shifts
        let shiftSource = false;
        let shiftDest = false;

        if (hoverBit && isResult && operation === 'LSHIFT') {
            if (hoverBit.index === index && index > 0) {
                shiftDest = true;
            }
        }

        return (
            <motion.button
                layout
                whileHover={isInput ? { scale: 1.1 } : {}}
                whileTap={isInput ? { scale: 0.95 } : {}}
                onClick={() => isInput && toggleBit(row as 'A' | 'B', index)}
                onMouseEnter={() => setHoverBit({ row, index })}
                onMouseLeave={() => setHoverBit(null)}
                className={`
                    relative w-10 h-14 md:w-12 md:h-16 rounded-lg flex flex-col items-center justify-center text-lg font-mono font-bold border transition-colors
                    ${isActive
                        ? 'bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                        : 'bg-black/40 border-white/5 text-gray-600'
                    }
                    ${isInput ? 'cursor-pointer hover:border-white/30' : 'cursor-default'}
                    ${isColumnActive ? 'bg-white/5' : ''}
                `}
            >
                <div className="text-xs absolute -top-4 text-gray-600 font-sans opacity-0 group-hover:opacity-100">{index}</div>
                {bit}

                {/* Visual connectors for active column */}
                <AnimatePresence>
                    {isColumnActive && row !== 'R' && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 24, opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="absolute -bottom-6 w-0.5 bg-gradient-to-b from-blue-500/50 to-purple-500/50 z-0"
                        />
                    )}
                </AnimatePresence>
            </motion.button>
        );
    };

    const OperationButton = ({ op, label, icon: Icon }: { op: Operation, label: string, icon: any }) => (
        <button
            onClick={() => setOperation(op)}
            className={`
                px-4 py-3 rounded-xl flex items-center gap-2 font-medium transition-all w-full md:w-auto justify-center
                ${operation === op
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 ring-2 ring-blue-400 ring-offset-2 ring-offset-[#0a0a0f]'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }
            `}
        >
            <Icon className="w-4 h-4" />
            {label}
        </button>
    );

    return (
        <div className="flex flex-col gap-12">
            {/* Controls */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-wrap gap-2 justify-center backdrop-blur-md">
                <OperationButton op="AND" label="AND" icon={Wand2} />
                <OperationButton op="OR" label="OR" icon={Zap} />
                <OperationButton op="XOR" label="XOR" icon={Shield} />
                <div className="w-px h-8 bg-white/10 mx-2 hidden md:block" />
                <OperationButton op="NOT" label="NOT" icon={RefreshCw} />
                <OperationButton op="LSHIFT" label="L-SHIFT" icon={ArrowLeft} />
                <OperationButton op="RSHIFT" label="R-SHIFT" icon={ArrowRight} />
            </div>

            {/* Visualization Stage */}
            <div className="flex flex-col items-center gap-8 relative">

                {/* Input A */}
                <div className="relative group">
                    <div className="absolute -left-16 top-1/2 -translate-y-1/2 text-gray-500 font-mono text-sm hidden md:block">ROW A</div>
                    <div className="flex gap-2">
                        {[7, 6, 5, 4, 3, 2, 1, 0].map(i => (
                            <BitBox key={`A-${i}`} bit={getBit(rowA, i)} index={i} row="A" isInput={true} />
                        ))}
                    </div>
                </div>

                {/* Operator Symbol / Visual */}
                <div className="h-12 flex items-center justify-center">
                    <div className="w-full h-px bg-white/10 absolute left-0 right-0 max-w-2xl mx-auto" />
                    <div className="bg-[#0a0a0f] px-6 py-1 rounded-full border border-white/10 z-10 text-purple-400 font-bold tracking-widest uppercase text-sm shadow-xl">
                        {operation}
                    </div>
                </div>

                {/* Input B (Hidden for Single Operand Ops) */}
                <AnimatePresence mode="popLayout">
                    {!['NOT', 'LSHIFT', 'RSHIFT'].includes(operation) && (
                        <motion.div
                            initial={{ opacity: 0, height: 0, scale: 0.9 }}
                            animate={{ opacity: 1, height: 'auto', scale: 1 }}
                            exit={{ opacity: 0, height: 0, scale: 0.9 }}
                            className="relative group origin-center"
                        >
                            <div className="absolute -left-16 top-1/2 -translate-y-1/2 text-gray-500 font-mono text-sm hidden md:block">ROW B</div>
                            <div className="flex gap-2">
                                {[7, 6, 5, 4, 3, 2, 1, 0].map(i => (
                                    <BitBox key={`B-${i}`} bit={getBit(rowB, i)} index={i} row="B" isInput={true} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Equals / Arrow Down */}
                <div className="text-gray-600">
                    <ArrowDownUpIcon className="w-6 h-6 animate-bounce" />
                </div>

                {/* Result */}
                <div className="relative">
                    <div className="absolute -left-16 top-1/2 -translate-y-1/2 text-green-500/50 font-mono text-sm hidden md:block">RESULT</div>
                    <div className="flex gap-2 p-4 bg-green-500/5 rounded-2xl border border-green-500/20">
                        {[7, 6, 5, 4, 3, 2, 1, 0].map(i => (
                            <BitBox key={`R-${i}`} bit={getBit(result, i)} index={i} row="R" isResult={true} />
                        ))}
                    </div>
                </div>

                {/* Decimal Readout */}
                <div className="flex gap-8 text-sm font-mono pt-4 text-gray-500">
                    <div className="flex flex-col items-center">
                        <span>DECIMAL</span>
                        <span className="text-white text-xl">{result}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span>HEX</span>
                        <span className="text-purple-400 text-xl">0x{result.toString(16).toUpperCase().padStart(2, '0')}</span>
                    </div>
                </div>

            </div>
        </div>
    );
}

function ArrowDownUpIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m3 16 4 4 4-4" />
            <path d="M7 20V4" />
            <path d="m21 8-4-4-4 4" />
            <path d="M17 4v16" />
        </svg>
    )
}
