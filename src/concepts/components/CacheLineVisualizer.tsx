import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Cpu, ArrowRight, RefreshCw, Zap, AlertCircle } from 'lucide-react';

// Constants
const MEMORY_SIZE = 64; // 64 bytes total
const CACHE_LINE_SIZE = 4; // 4 bytes per line
const CACHE_LINES_COUNT = 4; // Number of slots in L1 cache

interface CacheLine {
    tag: number; // The block index in memory
    data: number[]; // The actual data (indices)
    lastAccessed: number;
}

export default function CacheLineVisualizer() {
    const [memory] = useState<number[]>(Array.from({ length: MEMORY_SIZE }, (_, i) => i));
    const [cache, setCache] = useState<(CacheLine | null)[]>(Array(CACHE_LINES_COUNT).fill(null));
    const [lastAccessTime, setLastAccessTime] = useState(0);
    const [accessResult, setAccessResult] = useState<'HIT' | 'MISS' | null>(null);
    const [activeAddress, setActiveAddress] = useState<number | null>(null);
    const [transferringBlock, setTransferringBlock] = useState<number | null>(null);

    const handleAccess = (address: number) => {
        setActiveAddress(address);
        setLastAccessTime(Date.now());

        const blockIndex = Math.floor(address / CACHE_LINE_SIZE);

        // Check if block is in cache
        const existingLineIndex = cache.findIndex(line => line?.tag === blockIndex);

        if (existingLineIndex !== -1) {
            // CACHE HIT
            setAccessResult('HIT');
            setCache(prev => {
                const newCache = [...prev];
                if (newCache[existingLineIndex]) {
                    newCache[existingLineIndex] = {
                        ...newCache[existingLineIndex]!,
                        lastAccessed: Date.now()
                    };
                }
                return newCache;
            });
        } else {
            // CACHE MISS
            setAccessResult('MISS');
            setTransferringBlock(blockIndex);

            // Simulate fetch delay
            setTimeout(() => {
                setCache(prev => {
                    const newCache = [...prev];

                    // Find empty slot or LRU
                    let targetSlot = newCache.findIndex(line => line === null);
                    if (targetSlot === -1) {
                        // Find LRU
                        targetSlot = newCache.reduce((minIndex, line, index, arr) => {
                            return (line?.lastAccessed || 0) < (arr[minIndex]?.lastAccessed || 0) ? index : minIndex;
                        }, 0);
                    }

                    const newData = Array.from({ length: CACHE_LINE_SIZE }, (_, i) => blockIndex * CACHE_LINE_SIZE + i);

                    newCache[targetSlot] = {
                        tag: blockIndex,
                        data: newData,
                        lastAccessed: Date.now()
                    };
                    return newCache;
                });
                setTransferringBlock(null);
            }, 800);
        }
    };

    const handleReset = () => {
        setCache(Array(CACHE_LINES_COUNT).fill(null));
        setAccessResult(null);
        setActiveAddress(null);
        setTransferringBlock(null);
    };

    return (
        <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto p-4 select-none">

            {/* Visualizer Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">

                {/* LEFT: Main Memory */}
                <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 relative z-20">


                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <Database size={20} className="text-blue-400" />
                        Main Memory (RAM)
                        <span className="text-xs font-normal text-slate-400 ml-auto">
                            Click any byte to fetch
                        </span>
                    </h3>

                    <div className="grid grid-cols-8 gap-1.5 auto-rows-min">
                        {memory.map((addr) => {
                            const blockIndex = Math.floor(addr / CACHE_LINE_SIZE);
                            const isBlockTransferring = transferringBlock === blockIndex;
                            const isActive = activeAddress === addr;

                            // Alternating background for visual grouping of lines
                            const isEvenBlock = blockIndex % 2 === 0;

                            return (
                                <motion.button
                                    key={addr}
                                    onClick={() => !transferringBlock && handleAccess(addr)}
                                    whileHover={{ scale: 1.1, zIndex: 10 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`
                    aspect-square rounded flex items-center justify-center text-[10px] font-mono transition-colors relative
                    ${isActive ? 'bg-amber-500 text-black font-bold z-10 ring-2 ring-white' :
                                            isBlockTransferring ? 'bg-blue-500/50 text-white' :
                                                isEvenBlock ? 'bg-white/5 text-slate-400 hover:bg-blue-500/30 hover:text-white' : 'bg-white/10 text-slate-400 hover:bg-blue-500/30 hover:text-white'
                                        }
                  `}
                                >
                                    {addr.toString(16).toUpperCase().padStart(2, '0')}

                                    {/* Visual Line grouping border (optional, maybe subtle) */}
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Transfer Animation Overlay */}
                    <AnimatePresence>
                        {transferringBlock !== null && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1, x: 200, y: 0 }}
                                exit={{ opacity: 0, scale: 0.5, x: 400 }}
                                transition={{ duration: 0.8, ease: "easeInOut" }}
                                className="absolute inset-0 pointer-events-none flex items-center justify-center z-50 origin-left"
                            >
                                <div className="bg-blue-500 text-white px-4 py-2 rounded-full shadow-xl shadow-blue-500/50 font-bold flex items-center gap-2">
                                    <ArrowRight className="animate-pulse" />
                                    Fetching Line...
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* RIGHT: CPU L1 Cache */}
                <div className="flex flex-col gap-4">
                    {/* Status Panel - Moved here for better visibility on mobile/desktop split */}
                    <div className="bg-slate-800 rounded-xl p-4 border border-white/10 flex items-center justify-between min-h-[80px]">
                        <div className="flex flex-col">
                            <span className="text-sm text-slate-400">Status</span>
                            <div className="text-xl font-bold flex items-center gap-2">
                                {accessResult === 'HIT' && <span className="text-emerald-400 flex items-center gap-1"><Zap size={20} /> CACHE HIT!</span>}
                                {accessResult === 'MISS' && <span className="text-red-400 flex items-center gap-1"><AlertCircle size={20} /> CACHE MISS</span>}
                                {!accessResult && <span className="text-slate-600">Waiting for request...</span>}
                            </div>
                        </div>
                        <button
                            onClick={handleReset}
                            className="p-2 hover:bg-white/10 rounded-lg text-slate-400 transition-colors"
                            title="Reset Cache"
                        >
                            <RefreshCw size={20} />
                        </button>
                    </div>

                    <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 flex-1 relative overflow-hidden">


                        <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                            <Cpu size={20} className="text-emerald-400" />
                            L1 Cache (4 Lines)
                        </h3>

                        <div className="flex flex-col gap-4">
                            {cache.map((line, idx) => (
                                <div
                                    key={idx}
                                    className={`
                        h-16 rounded-lg border-2 border-dashed flex items-center px-4 relative transition-all
                        ${line ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-700 bg-slate-800/20'}
                        ${line && accessResult === 'HIT' && line.tag === Math.floor(activeAddress! / CACHE_LINE_SIZE) ? 'ring-2 ring-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]' : ''}
                    `}
                                >
                                    {!line ? (
                                        <span className="text-slate-600 font-mono text-sm w-full text-center">Empty Slot</span>
                                    ) : (
                                        <div className="flex items-center gap-2 w-full">
                                            <div className="text-[10px] text-emerald-500 font-mono border-r border-emerald-500/30 pr-2 mr-2">
                                                TAG: {line.tag.toString(16).toUpperCase().padStart(2, '0')}
                                            </div>
                                            <div className="flex-1 grid grid-cols-4 gap-1">
                                                {line.data.map((val) => (
                                                    <motion.div
                                                        key={val}
                                                        layoutId={`byte-${val}`} // Shared layout ID for potential future advanced anims
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        className={`
                                            h-8 rounded flex items-center justify-center font-mono text-xs
                                            ${activeAddress === val ? 'bg-amber-500 text-black font-bold shadow-lg scale-110 z-10' : 'bg-slate-700 text-slate-300'}
                                        `}
                                                    >
                                                        {val.toString(16).toUpperCase().padStart(2, '0')}
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* Legend / Info */}
            <div className="flex gap-4 items-center justify-center text-xs text-slate-400">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-slate-700 rounded"></div>
                    <span>Cached Byte</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-500 rounded"></div>
                    <span>Requested Byte</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-emerald-500/50 rounded"></div>
                    <span>Cache Line</span>
                </div>
            </div>
        </div>
    );
}
