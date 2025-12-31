import React from 'react';

import { Layers, MousePointerClick, RefreshCcw, Zap, Plus, X } from 'lucide-react';
import { BitGroup } from '../../components/common/BitGroup';

export type BitwiseOperation = 'AND' | 'OR' | 'XOR';

interface BitMaskingVisualizerProps {
    input: number;
    setInput: (val: number) => void;
    mask: number;
    setMask: (val: number) => void;
    operation: BitwiseOperation;
    setOperation: (op: BitwiseOperation) => void;
}

export const BitMaskingVisualizer: React.FC<BitMaskingVisualizerProps> = ({
    input,
    setInput,
    mask,
    setMask,
    operation,
    setOperation
}) => {
    // Helpers to convert number <-> boolean[]
    const toBits = (num: number): boolean[] => {
        return Array.from({ length: 8 }, (_, i) => !!((num >> (7 - i)) & 1));
    };

    const handleInputToggle = (index: number) => {
        // index 0 is MSB (7th bit), index 7 is LSB (0th bit)
        // BitGroup usually displays standard array order: 0 is left.
        // If BitGroup[0] is MSB (128), then the bit shift is (7 - index).
        const bitValue = 1 << (7 - index);
        const newInput = input ^ bitValue;
        setInput(newInput);
    };

    const handleMaskToggle = (index: number) => {
        const bitValue = 1 << (7 - index);
        const newMask = mask ^ bitValue;
        setMask(newMask);
    };

    const result = (() => {
        switch (operation) {
            case 'AND': return input & mask;
            case 'OR': return input | mask;
            case 'XOR': return input ^ mask;
        }
    })();

    const operations = [
        {
            id: 'AND' as const,
            name: 'Wait (AND)',
            icon: X,
            description: 'Extract bits (Mask 1 passes, 0 blocks)',
            styles: {
                buttonActive: 'bg-blue-500/20 border-blue-500/50 shadow-lg shadow-blue-900/20',
                iconBg: 'bg-blue-500',
                text: 'text-blue-400',
                border: 'border-blue-500',
                bgUser: 'bg-blue-500/10',
                borderUser: 'border-blue-500/20',
                label: 'text-blue-400'
            }
        },
        {
            id: 'OR' as const,
            name: 'Set (OR)',
            icon: Plus,
            description: 'Force bits to 1 (Mask 1 sets, 0 ignores)',
            styles: {
                buttonActive: 'bg-green-500/20 border-green-500/50 shadow-lg shadow-green-900/20',
                iconBg: 'bg-green-500',
                text: 'text-green-400',
                border: 'border-green-500',
                bgUser: 'bg-green-500/10',
                borderUser: 'border-green-500/20',
                label: 'text-green-400'
            }
        },
        {
            id: 'XOR' as const,
            name: 'Toggle (XOR)',
            icon: Zap,
            description: 'Flip bits (Mask 1 flips, 0 ignores)',
            styles: {
                buttonActive: 'bg-purple-500/20 border-purple-500/50 shadow-lg shadow-purple-900/20',
                iconBg: 'bg-purple-500',
                text: 'text-purple-400',
                border: 'border-purple-500',
                bgUser: 'bg-purple-500/10',
                borderUser: 'border-purple-500/20',
                label: 'text-purple-400'
            }
        },
    ];

    const currentOp = operations.find(op => op.id === operation) || operations[0];

    if (!currentOp) return <div className="text-white p-4">Error loading visualizer</div>;

    return (
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center w-full max-w-6xl mx-auto p-4 text-slate-300">

            {/* Main Visualizer Stage */}
            <div className="w-full max-w-4xl">
                <div className="relative bg-slate-900 rounded-2xl border border-white/10 p-8 pt-12 min-h-[500px]">

                    {/* Background Grid */}
                    <div className="absolute inset-0 bg-grid-white/[0.02] rounded-2xl pointer-events-none" />

                    <div className="relative space-y-8">

                        {/* INPUT ROW */}
                        <div className="flex flex-col gap-2 items-center">
                            <div className="flex justify-between w-full max-w-3xl items-end px-2">
                                <span className="text-sm font-medium text-slate-400">Input Data</span>
                                <span className="text-xs font-mono text-slate-500">0x{input.toString(16).toUpperCase().padStart(2, '0')}</span>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 shadow-inner w-full flex justify-center overflow-x-auto">
                                <BitGroup
                                    bits={toBits(input)}
                                    onChange={handleInputToggle}
                                    grouping="nibble"
                                    color="blue" // Input uses blue as neutral
                                    size="lg"
                                    className="flex-nowrap min-w-max"
                                />
                            </div>
                        </div>

                        {/* OPERATOR */}
                        <div className="flex items-center justify-center relative h-12">
                            <div className="absolute inset-x-0 h-px bg-white/10" />
                            <div
                                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 bg-slate-900 transition-colors duration-300 ${currentOp.styles.border}`}
                            >
                                <currentOp.icon className={`w-5 h-5 ${currentOp.styles.text}`} />
                            </div>
                        </div>

                        {/* MASK ROW */}
                        <div className="flex flex-col gap-2 items-center">
                            <div className="flex justify-between w-full max-w-3xl items-end px-2">
                                <span className={`text-sm font-medium ${currentOp.styles.label}`}>The Mask</span>
                                <span className="text-xs font-mono text-slate-500">0x{mask.toString(16).toUpperCase().padStart(2, '0')}</span>
                            </div>
                            <div className={`p-4 rounded-xl shadow-inner transition-colors duration-300 ${currentOp.styles.bgUser} ${currentOp.styles.borderUser} border w-full flex justify-center overflow-x-auto`}>
                                <BitGroup
                                    bits={toBits(mask)}
                                    onChange={handleMaskToggle}
                                    grouping="nibble"
                                    color={() => {
                                        // Dynamic coloring based on op
                                        if (operation === 'AND') return 'blue';
                                        if (operation === 'OR') return 'green';
                                        if (operation === 'XOR') return 'purple';
                                        return 'blue';
                                    }}
                                    size="lg"
                                    className="flex-nowrap min-w-max"
                                />
                            </div>
                        </div>

                        {/* RESULT ROW */}
                        <div className="flex flex-col gap-2 items-center pt-8 relative">
                            {/* Arrow Down */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4">
                                <div className="text-slate-500 animate-bounce">
                                    ↓
                                </div>
                            </div>

                            <div className="flex justify-between w-full max-w-3xl items-end px-2">
                                <span className="text-sm font-bold text-white">Result</span>
                                <span className="text-xs font-mono text-slate-400">0x{result.toString(16).toUpperCase().padStart(2, '0')}</span>
                            </div>
                            <div className="p-4 bg-black/40 rounded-xl border border-white/10 w-full flex justify-center shadow-[0_0_15px_rgba(0,0,0,0.3)] overflow-x-auto">
                                <BitGroup
                                    bits={toBits(result)}
                                    // Read only
                                    grouping="nibble"
                                    color="blue"
                                    isReadOnly={true}
                                    size="lg"
                                    className="flex-nowrap min-w-max"
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Controls Side Panel */}
            <div className="w-full lg:w-80 flex flex-col gap-6">

                {/* Operation Selector */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-5 space-y-4">
                    <h3 className="text-base font-semibold text-white flex items-center gap-2">
                        <Layers className="w-4 h-4 text-blue-400" />
                        Operation Mode
                    </h3>
                    <div className="flex flex-col gap-2">
                        {operations.map((op) => (
                            <button
                                key={op.id}
                                onClick={() => setOperation(op.id)}
                                className={`
                                    relative flex items-center gap-3 p-3 rounded-lg border text-left transition-all
                                    ${operation === op.id
                                        ? op.styles.buttonActive
                                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10 text-slate-400'
                                    }
                                `}
                            >
                                <div className={`
                                    w-8 h-8 rounded-full flex items-center justify-center shrink-0
                                    ${operation === op.id ? `${op.styles.iconBg} text-white` : 'bg-slate-800'}
                                `}>
                                    <op.icon className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className={`font-semibold ${operation === op.id ? 'text-white' : 'text-slate-300'}`}>
                                        {op.name}
                                    </div>
                                    <div className="text-[10px] text-slate-400 leading-tight mt-0.5">
                                        {op.description}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Quick Presets */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-5 space-y-4">
                    <h3 className="text-base font-semibold text-white flex items-center gap-2">
                        <MousePointerClick className="w-4 h-4 text-purple-400" />
                        Common Masks
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => { setOperation('AND'); setMask(0xF0); }}
                            className="text-xs p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-slate-300 transition-colors"
                        >
                            Upper Nibble
                        </button>
                        <button
                            onClick={() => { setOperation('AND'); setMask(0x0F); }}
                            className="text-xs p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-slate-300 transition-colors"
                        >
                            Lower Nibble
                        </button>
                        <button
                            onClick={() => { setOperation('OR'); setMask(0x80); }}
                            className="text-xs p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-slate-300 transition-colors"
                        >
                            Set MSB
                        </button>
                        <button
                            onClick={() => { setOperation('AND'); setMask(0x7F); }} // 0111 1111
                            className="text-xs p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-slate-300 transition-colors"
                        >
                            Clear MSB
                        </button>
                    </div>
                </div>

                {/* Reset */}
                <button
                    onClick={() => {
                        setInput(0xAA);
                        setMask(0x0F);
                        setOperation('AND');
                    }}
                    className="flex items-center justify-center gap-2 p-3 text-xs font-medium text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                >
                    <RefreshCcw className="w-3 h-3" />
                    Reset to Defaults
                </button>

            </div>

        </div>
    );
};
