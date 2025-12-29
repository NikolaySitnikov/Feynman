import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { FlagItem } from '../components/common/FlagItem';
import { SegmentedControl } from '../components/common/SegmentedControl';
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

type MaskMode = 'SET' | 'CLEAR' | 'TOGGLE' | 'CHECK';

export function BitMasking() {
    // State
    const [userFlags, setUserFlags] = useState<number>(0); // Initial: 0 (No permissions)
    const [mask, setMask] = useState<number>(1); // Initial mask: Bit 0
    const [mode, setMode] = useState<MaskMode>('SET');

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
            <p className="text-lg text-gray-300 leading-relaxed">
                <span className="text-white font-bold">Bit Masking</span> uses a pattern of bits (the "mask") to manipulate or analyze specific bits in a value.
                Think of it like a stencil.
            </p>

            <div className="space-y-4">
                <div className="p-4 rounded-xl border border-white/10 bg-black/20">
                    <h4 className="font-bold text-white mb-2">Current Mode: <span className={
                        mode === 'SET' ? 'text-green-400' :
                            mode === 'CLEAR' ? 'text-red-400' :
                                mode === 'TOGGLE' ? 'text-blue-400' : 'text-yellow-400'
                    }>{mode}</span></h4>

                    <p className="text-sm text-gray-400 leading-relaxed">
                        {mode === 'SET' && <span>Force bits to <strong>1</strong> using <code className="bg-white/10 px-1 rounded text-green-300">OR (|)</code>. Useful for adding permissions.</span>}
                        {mode === 'CLEAR' && <span>Force bits to <strong>0</strong> using <code className="bg-white/10 px-1 rounded text-red-300">AND NOT (& ~)</code>. Useful for removing permissions.</span>}
                        {mode === 'TOGGLE' && <span>Flip bits (0→1, 1→0) using <code className="bg-white/10 px-1 rounded text-blue-300">XOR (^)</code>. Useful for switches.</span>}
                        {mode === 'CHECK' && <span>Check if bits are ON using <code className="bg-white/10 px-1 rounded text-yellow-300">AND (&)</code>. Returns true only if ALL mask bits match.</span>}
                    </p>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-8 max-w-2xl mx-auto w-full">
            {/* Header / Mode Indicator */}
            <SegmentedControl
                options={[
                    { value: 'SET', label: 'SET' },
                    { value: 'CLEAR', label: 'CLEAR' },
                    { value: 'TOGGLE', label: 'TOGGLE' },
                    { value: 'CHECK', label: 'CHECK' },
                ]}
                value={mode}
                onChange={(val) => setMode(val as MaskMode)}
                className="w-full"
            />

            <div className="bg-black/20 rounded-2xl border border-white/5 p-6 space-y-8 flex-1 relative overflow-hidden shadow-xl">
                {/* 1. Current State - Interactive setup */}
                <div className="space-y-3">
                    <div className="flex justify-between w-full px-1">
                        <span className="text-xs font-bold uppercase tracking-widest text-purple-400">Current Permissions</span>
                        <span className="text-xs font-mono text-gray-500">0x{userFlags.toString(16).toUpperCase().padStart(2, '0')}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {FLAGS.map((flag) => (
                            <FlagItem
                                key={flag.id}
                                {...flag}
                                isActive={!!getBit(userFlags, flag.id)}
                                onToggle={(id) => setUserFlags(prev => prev ^ (1 << id))}
                                color={flag.color}
                            />
                        ))}
                    </div>
                </div>

                {/* Operator Visual */}
                <div className="flex items-center justify-center my-4 opacity-70">
                    <div className="bg-white/5 rounded-full p-3 border border-white/5 backdrop-blur-sm">
                        {mode === 'SET' && <span className="text-xl font-bold text-green-400">OR (|)</span>}
                        {mode === 'CLEAR' && <span className="text-xl font-bold text-red-400">AND NOT (& ~)</span>}
                        {mode === 'TOGGLE' && <span className="text-xl font-bold text-blue-400">XOR (^)</span>}
                        {mode === 'CHECK' && <span className="text-xl font-bold text-yellow-400">AND (&)</span>}
                    </div>
                </div>

                {/* 2. Mask - Interactive */}
                <div className="space-y-3">
                    <div className="flex justify-between w-full px-1">
                        <span className="text-xs font-bold uppercase tracking-widest text-white">The Mask</span>
                        <span className="text-xs font-mono text-gray-500">0x{mask.toString(16).toUpperCase().padStart(2, '0')}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {FLAGS.map((flag) => (
                            <FlagItem
                                key={`mask-${flag.id}`}
                                {...flag}
                                isActive={!!getBit(mask, flag.id)}
                                onToggle={toggleMaskBit}
                                color={flag.color} // Maybe utilize a generic 'mask' color, but keeping specific colors helps correlation
                            />
                        ))}
                    </div>
                </div>

                {/* Equals */}
                <div className="h-px bg-white/10 w-full" />

                {/* 3. Result */}
                <div className="relative min-h-[140px]">
                    <AnimatePresence mode="wait">
                        {mode === 'CHECK' ? (
                            <motion.div
                                key="check-result"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className={`
                                    p-6 rounded-xl border text-center transition-colors flex flex-col items-center justify-center h-full
                                    ${isMatch ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}
                                `}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    {isMatch ? <Check className="w-8 h-8 text-green-400" /> : <X className="w-8 h-8 text-red-400" />}
                                    <span className={`text-2xl font-bold ${isMatch ? 'text-green-300' : 'text-red-300'}`}>
                                        {isMatch ? 'Access Granted' : 'Access Denied'}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-400">
                                    {isMatch ? 'All required mask bits are present.' : 'Missing required bits.'}
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="modify-result"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="space-y-3"
                            >
                                <div className="flex justify-between w-full px-1">
                                    <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Result</span>
                                    <span className="text-xs font-mono text-gray-500">0x{resultFlags.toString(16).toUpperCase().padStart(2, '0')}</span>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    {FLAGS.map((flag) => (
                                        <FlagItem
                                            key={`res-${flag.id}`}
                                            {...flag}
                                            isActive={!!getBit(resultFlags, flag.id)}
                                            disabled={true}
                                            color={flag.color}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Bit Masking"
            hierarchy={["Core Concepts", "Logic Gates"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => {
                setUserFlags(0);
                setMask(1);
                setMode('SET');
            }}
            prevConcept={{ id: 'bitwise-operations', label: 'Bitwise Ops' }}
            nextConcept={{ id: 'endianness', label: 'Endianness' }}
            experiments={[
                "Start empty. Create a 'Super User' mask (ADMIN + WRITE + READ) and SET it.",
                "Give yourself all permissions. Mask 'DELETE' and 'ADMIN'. Use CLEAR to remove them.",
                "Set a mask for WRITE. Use CHECK. Toggle your WRITE permission to see Access Granted/Denied."
            ]}
        />
    );
}

