import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Shield, Eye, Edit3, Trash2, Share2, Download, Upload, Zap, Check, X } from 'lucide-react';

// Define flags with icons and labels
const FLAGS = [
    { id: 0, label: 'READ', icon: Eye, color: 'blue' },
    { id: 1, label: 'WRITE', icon: Edit3, color: 'green' },
    { id: 2, label: 'EXECUTE', icon: Zap, color: 'yellow' },
    { id: 3, label: 'DELETE', icon: Trash2, color: 'red' },
    { id: 4, label: 'ADMIN', icon: Shield, color: 'purple' },
    { id: 5, label: 'SHARE', icon: Share2, color: 'indigo' },
    { id: 6, label: 'DOWNLOAD', icon: Download, color: 'cyan' },
    { id: 7, label: 'UPLOAD', icon: Upload, color: 'orange' },
];

export function BitMasking({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    // State
    const [userFlags, setUserFlags] = useState<number>(0); // Initial: 0 (No permissions)
    const [mask, setMask] = useState<number>(1); // Initial mask: Bit 0
    const [mode, setMode] = useState<'SET' | 'CLEAR' | 'TOGGLE' | 'CHECK'>('SET');

    // Logic
    const resultFlags = useMemo(() => {
        switch (mode) {
            case 'SET': return userFlags | mask;
            case 'CLEAR': return userFlags & ~mask;
            case 'TOGGLE': return userFlags ^ mask;
            case 'CHECK': return (userFlags & mask) === mask ? mask : 0; // Visualizing the result of the check
            default: return userFlags;
        }
    }, [userFlags, mask, mode]);

    const isMatch = useMemo(() => {
        if (mode !== 'CHECK') return false;
        return (userFlags & mask) === mask;
    }, [userFlags, mask, mode]);

    // Helpers
    const getBit = (val: number, bitIndex: number) => (val >> bitIndex) & 1;
    const toggleMaskBit = (bitIndex: number) => {
        setMask(prev => prev ^ (1 << bitIndex));
    };

    // Explanation Text
    const explanation = (
        <div className="space-y-6">
            <p className="text-lg">
                <strong>Bit Masking</strong> is a technique where we use a specific pattern of bits (the "mask") to manipulate or analyze specific bits in a value.
            </p>
            <p className="text-gray-400">
                Think of a stencil (mask) placed over a drawing (value). You can choose to paint through the holes (set), erase through the holes (clear), or just look through them (check).
            </p>

            <div className="space-y-4">
                <div
                    onClick={() => setMode('SET')}
                    className={`p-4 rounded-lg border border-green-500/20 bg-green-500/5 transition-all cursor-pointer hover:bg-green-500/10 ${mode === 'SET' ? 'ring-1 ring-green-500' : ''}`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-green-300">Set (Turn ON)</h4>
                        <code className="text-xs bg-black/30 px-2 py-0.5 rounded text-green-400">flags | mask</code>
                    </div>
                    <p className="text-sm text-gray-400">Forces specific bits to <strong>1</strong> using <span className="text-green-300">OR</span>.</p>
                </div>

                <div
                    onClick={() => setMode('CLEAR')}
                    className={`p-4 rounded-lg border border-red-500/20 bg-red-500/5 transition-all cursor-pointer hover:bg-red-500/10 ${mode === 'CLEAR' ? 'ring-1 ring-red-500' : ''}`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-red-300">Clear (Turn OFF)</h4>
                        <code className="text-xs bg-black/30 px-2 py-0.5 rounded text-red-400">flags & ~mask</code>
                    </div>
                    <p className="text-sm text-gray-400">Forces specific bits to <strong>0</strong> using <span className="text-purple-300">AND</span> with <span className="text-red-300">NOT</span>.</p>
                </div>

                <div
                    onClick={() => setMode('TOGGLE')}
                    className={`p-4 rounded-lg border border-blue-500/20 bg-blue-500/5 transition-all cursor-pointer hover:bg-blue-500/10 ${mode === 'TOGGLE' ? 'ring-1 ring-blue-500' : ''}`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-blue-300">Toggle (Flip)</h4>
                        <code className="text-xs bg-black/30 px-2 py-0.5 rounded text-blue-400">flags ^ mask</code>
                    </div>
                    <p className="text-sm text-gray-400">Inverts specific bits (0→1, 1→0) using <span className="text-blue-300">XOR</span>.</p>
                </div>

                <div
                    onClick={() => setMode('CHECK')}
                    className={`p-4 rounded-lg border border-yellow-500/20 bg-yellow-500/5 transition-all cursor-pointer hover:bg-yellow-500/10 ${mode === 'CHECK' ? 'ring-1 ring-yellow-500' : ''}`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-yellow-300">Check (Is ON?)</h4>
                        <code className="text-xs bg-black/30 px-2 py-0.5 rounded text-yellow-400">(flags & mask) == mask</code>
                    </div>
                    <p className="text-sm text-gray-400">Checks if specific bits are set using <span className="text-purple-300">AND</span>.</p>
                </div>
            </div>
        </div>
    );

    const renderFlagGrid = (value: number, label: string, isInteractive: boolean, onChange?: (index: number) => void) => (
        <div className="space-y-3">
            <div className="flex justify-between w-full px-1">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{label}</span>
                <span className="text-xs font-mono text-gray-500">0x{value.toString(16).toUpperCase().padStart(2, '0')}</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
                {FLAGS.map((flag) => {
                    const isOn = !!getBit(value, flag.id);
                    const Icon = flag.icon;
                    return (
                        <button
                            key={flag.id}
                            onClick={() => onChange && onChange(flag.id)}
                            disabled={!isInteractive}
                            className={`
                                flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all relative overflow-hidden group
                                ${isOn
                                    ? `bg-${flag.color}-500/20 border-${flag.color}-500/50 text-${flag.color}-300`
                                    : 'bg-white/5 border-white/5 text-gray-600 grayscale hover:grayscale-0'
                                }
                                ${isInteractive ? 'cursor-pointer hover:bg-white/10' : 'cursor-default'}
                            `}
                        >
                            <Icon className={`w-5 h-5 ${isOn ? '' : 'opacity-50'}`} />
                            <span className="text-[10px] font-bold tracking-wider">{flag.label}</span>
                            {/* Bit indicator */}
                            <span className="absolute top-1 right-1 text-[9px] font-mono opacity-30">{flag.id}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-6">
            {/* Header / Mode Indicator */}
            <div className="flex justify-center">
                <div className="inline-flex bg-white/5 p-1 rounded-lg border border-white/10">
                    {(['SET', 'CLEAR', 'TOGGLE', 'CHECK'] as const).map(m => (
                        <button
                            key={m}
                            onClick={() => setMode(m)}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${mode === m ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-black/20 rounded-xl border border-white/5 p-6 space-y-8 flex-1 relative overflow-hidden">
                {/* 1. Current State - Interactive setup */}
                {renderFlagGrid(userFlags, "Current Permissions (User)", true, (id) => setUserFlags(prev => prev ^ (1 << id)))}

                {/* Operator Visual */}
                <div className="flex items-center justify-center -my-2 opacity-50">
                    <div className="bg-white/10 rounded-full p-2">
                        {mode === 'SET' && <span className="text-xl font-bold text-green-400">OR (|)</span>}
                        {mode === 'CLEAR' && <span className="text-xl font-bold text-red-400">AND NOT (& ~)</span>}
                        {mode === 'TOGGLE' && <span className="text-xl font-bold text-blue-400">XOR (^)</span>}
                        {mode === 'CHECK' && <span className="text-xl font-bold text-yellow-400">AND (&)</span>}
                    </div>
                </div>

                {/* 2. Mask - Interactive */}
                {renderFlagGrid(mask, "The Mask (Target Bits)", true, toggleMaskBit)}

                {/* Equals */}
                <div className="h-px bg-white/10 w-full" />

                {/* 3. Result */}
                <div className="relative">
                    {mode === 'CHECK' ? (
                        <motion.div
                            initial={false}
                            animate={{
                                backgroundColor: isMatch ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                borderColor: isMatch ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'
                            }}
                            className="p-4 rounded-xl border text-center transition-colors"
                        >
                            <div className="flex items-center justify-center gap-3 mb-2">
                                {isMatch ? (
                                    <Check className="w-8 h-8 text-green-400" />
                                ) : (
                                    <X className="w-8 h-8 text-red-400" />
                                )}
                                <span className={`text-xl font-bold ${isMatch ? 'text-green-300' : 'text-red-300'}`}>
                                    {isMatch ? 'Access Granted' : 'Access Denied'}
                                </span>
                            </div>
                            <p className="text-sm text-gray-400">
                                {isMatch ? 'All required bits in mask are present.' : 'Missing required bits from mask.'}
                            </p>
                        </motion.div>
                    ) : (
                        renderFlagGrid(resultFlags, "Resulting Permissions", false)
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Bit Masking"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ label: "Bitwise Operations", id: "bitwise-operations" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => {
                setUserFlags(0);
                setMask(1);
                setMode('SET');
            }}
            experiments={[
                "Start with empty permissions. Create a 'Super User' mask (ADMIN + WRITE + READ) and SET it.",
                "Give yourself all permissions, then use a mask to CLEAR just the destructive ones (DELETE, ADMIN).",
                "Set a mask for WRITE permission. Use CHECK to see if you have it. Then toggle WRITE on/off in your permissions."
            ]}
        />
    );
}
