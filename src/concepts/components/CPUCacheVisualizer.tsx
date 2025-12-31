
import { useState, useEffect } from 'react';
import { Database, Cpu, ArrowRight, RefreshCw } from 'lucide-react';

interface CacheBlock {
    id: string;
    value: string;
    lastAccessed: number;
}

type RequestState = 'idle' | 'checking_l1' | 'checking_l2' | 'checking_l3' | 'fetching_ram' | 'filling_l3' | 'filling_l2' | 'filling_l1' | 'complete';

export default function CPUCacheVisualizer() {
    const [l1, setL1] = useState<CacheBlock[]>([]);
    const [l2, setL2] = useState<CacheBlock[]>([]);
    const [l3, setL3] = useState<CacheBlock[]>([]);
    const [ram] = useState<string[]>(['Avatar 2', 'GTA VI', 'Half-Life 3', 'Recipe', 'Homework', 'ToDo List', 'Music', 'Photo']);

    const [requestState, setRequestState] = useState<RequestState>('idle');
    const [requestedData, setRequestedData] = useState<string | null>(null);
    const [message, setMessage] = useState("Ready to process data requests");
    const [stats, setStats] = useState({ hits: 0, misses: 0 });

    const L1_SIZE = 2;
    const L2_SIZE = 4;
    const L3_SIZE = 6;

    const requestData = (data: string) => {
        if (requestState !== 'idle') return;
        setRequestedData(data);
        setRequestState('checking_l1');
        setMessage(`CPU Requesting: ${data}`);
    };

    const addToCache = (setCache: React.Dispatch<React.SetStateAction<CacheBlock[]>>, size: number, data: string) => {
        setCache(prev => {
            const newCache = [...prev];
            if (newCache.length >= size) {
                // simple LRU-ish: remove first (oldest)
                newCache.shift();
            }
            newCache.push({ id: data, value: data, lastAccessed: Date.now() });
            return newCache;
        });
    };

    useEffect(() => {
        if (!requestedData) return;

        let timeout: ReturnType<typeof setTimeout>;

        const processState = () => {
            switch (requestState) {
                case 'checking_l1':
                    timeout = setTimeout(() => {
                        const hit = l1.find(b => b.id === requestedData);
                        if (hit) {
                            setMessage("L1 Cache HIT! 🔥 Super fast!");
                            setStats(s => ({ ...s, hits: s.hits + 1 }));
                            setRequestState('complete');
                        } else {
                            setMessage("L1 Miss. Checking L2...");
                            setRequestState('checking_l2');
                        }
                    }, 800);
                    break;

                case 'checking_l2':
                    timeout = setTimeout(() => {
                        const hit = l2.find(b => b.id === requestedData);
                        if (hit) {
                            setMessage("L2 Cache HIT! Fast.");
                            addToCache(setL1, L1_SIZE, requestedData);
                            setStats(s => ({ ...s, hits: s.hits + 1 }));
                            setRequestState('complete');
                        } else {
                            setMessage("L2 Miss. Checking L3...");
                            setRequestState('checking_l3');
                        }
                    }, 1000);
                    break;

                case 'checking_l3':
                    timeout = setTimeout(() => {
                        const hit = l3.find(b => b.id === requestedData);
                        if (hit) {
                            setMessage("L3 Cache HIT! Decent.");
                            addToCache(setL1, L1_SIZE, requestedData);
                            addToCache(setL2, L2_SIZE, requestedData);
                            setStats(s => ({ ...s, hits: s.hits + 1 }));
                            setRequestState('complete');
                        } else {
                            setMessage("L3 Miss. Fetching from RAM (Slow!)...");
                            setRequestState('fetching_ram');
                        }
                    }, 1200);
                    break;

                case 'fetching_ram':
                    timeout = setTimeout(() => {
                        setMessage("Found in RAM. Filling Caches...");
                        setStats(s => ({ ...s, misses: s.misses + 1 }));
                        setRequestState('filling_l3');
                    }, 2000); // Penalty for RAM
                    break;

                case 'filling_l3':
                    timeout = setTimeout(() => {
                        addToCache(setL3, L3_SIZE, requestedData);
                        setRequestState('filling_l2');
                    }, 500);
                    break;

                case 'filling_l2':
                    timeout = setTimeout(() => {
                        addToCache(setL2, L2_SIZE, requestedData);
                        setRequestState('filling_l1');
                    }, 500);
                    break;

                case 'filling_l1':
                    timeout = setTimeout(() => {
                        addToCache(setL1, L1_SIZE, requestedData);
                        setMessage("Data delivered to CPU. Cached for next time!");
                        setRequestState('complete');
                    }, 500);
                    break;

                case 'complete':
                    timeout = setTimeout(() => {
                        setRequestState('idle');
                        setRequestedData(null);
                        setMessage("Ready.");
                    }, 1500);
                    break;
            }
        };

        processState();
        return () => clearTimeout(timeout);
    }, [requestState, requestedData, l1, l2, l3]); // Intentionally omitting setters and helpers to avoid loops

    const reset = () => {
        setL1([]);
        setL2([]);
        setL3([]);
        setRequestState('idle');
        setRequestedData(null);
        setStats({ hits: 0, misses: 0 });
        setMessage("Caches cleared.");
    };

    return (
        <div className="flex flex-col gap-6 p-6 bg-slate-900 rounded-xl border border-slate-800 text-slate-100 max-w-4xl mx-auto font-sans">

            {/* Header / Stats */}
            <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-lg">
                <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${requestState === 'idle' ? 'bg-green-500' : 'bg-amber-500 animate-pulse'}`} />
                    <span className="font-mono text-sm">{message}</span>
                </div>
                <div className="flex gap-4 text-sm font-mono">
                    <span className="text-green-400">Hits: {stats.hits}</span>
                    <span className="text-red-400">Misses: {stats.misses}</span>
                    <button onClick={reset} className="flex items-center gap-1 hover:text-white transition-colors">
                        <RefreshCw size={14} /> Reset
                    </button>
                </div>
            </div>

            {/* Main Diagram */}
            <div className="flex flex-col md:flex-row gap-4 items-stretch justify-center relative min-h-[400px]">

                {/* CPU */}
                <div className="flex-1 flex flex-col justify-center items-center gap-4">
                    <div className={`relative p-6 bg-blue-600/20 border-2 ${requestState === 'checking_l1' ? 'border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.3)]' : 'border-blue-500'} rounded-2xl w-full max-w-[200px] flex flex-col items-center gap-2 transition-all duration-300`}>
                        <Cpu className="w-12 h-12 text-blue-400" />
                        <span className="font-bold text-lg">CPU Core</span>
                        <div className="text-xs text-blue-300 text-center">Master Chef</div>
                    </div>

                    {/* Data Requests Input */}
                    <div className="grid grid-cols-2 gap-2 w-full max-w-[240px]">
                        {ram.map(item => (
                            <button
                                key={item}
                                onClick={() => requestData(item)}
                                disabled={requestState !== 'idle'}
                                className={`
                                    px-3 py-2 text-xs rounded-md transition-all border
                                    ${requestedData === item
                                        ? 'bg-amber-500 border-amber-400 text-black font-bold scale-105'
                                        : 'bg-slate-800 border-slate-700 hover:border-slate-500 hover:bg-slate-750'
                                    }
                                    disabled:opacity-50 disabled:cursor-not-allowed
                                `}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Arrow Flow Representation */}
                <div className="hidden md:flex flex-col justify-center items-center gap-2 text-slate-600 w-12">
                    <ArrowRight className={`w-8 h-8 transition-colors ${['checking_l1', 'checking_l2', 'checking_l3', 'fetching_ram'].includes(requestState) ? 'text-amber-500 animate-pulse' : ''}`} />
                </div>

                {/* Memory Hierarchy */}
                <div className="flex-[2] flex flex-col gap-3">

                    {/* L1 */}
                    <CacheLevelDisplay
                        name="L1 Cache"
                        desc="Super Fast (Desktop)"
                        data={l1}
                        size={L1_SIZE}
                        color="bg-emerald-500"
                        active={requestState === 'checking_l1' || requestState === 'filling_l1'}
                        highlight={requestedData}
                    />

                    {/* L2 */}
                    <CacheLevelDisplay
                        name="L2 Cache"
                        desc="Fast (Bookshelf)"
                        data={l2}
                        size={L2_SIZE}
                        color="bg-teal-500"
                        active={requestState === 'checking_l2' || requestState === 'filling_l2'}
                        highlight={requestedData}
                    />

                    {/* L3 */}
                    <CacheLevelDisplay
                        name="L3 Cache"
                        desc="Medium (Cabinet)"
                        data={l3}
                        size={L3_SIZE}
                        color="bg-cyan-600"
                        active={requestState === 'checking_l3' || requestState === 'filling_l3'}
                        highlight={requestedData}
                    />

                    {/* RAM */}
                    <div className={`
                        mt-4 p-4 rounded-xl border-2 transition-all duration-300
                        ${requestState === 'fetching_ram'
                            ? 'bg-rose-900/20 border-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                            : 'bg-slate-800/50 border-slate-700'
                        }
                    `}>
                        <div className="flex items-center gap-2 mb-2">
                            <Database className="w-5 h-5 text-rose-400" />
                            <span className="font-bold text-slate-200">RAM (Main Memory)</span>
                            <span className="text-xs text-rose-300/70 ml-auto">Slow Warehouse</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {ram.map(item => (
                                <div key={item} className={`
                                    bg-slate-900 p-2 rounded text-xs text-center border border-slate-800
                                    ${requestState === 'fetching_ram' && requestedData === item ? 'ring-2 ring-rose-500 animate-pulse' : ''}
                                `}>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

function CacheLevelDisplay({ name, desc, data, size, color, active, highlight }: { name: string, desc: string, data: CacheBlock[], size: number, color: string, active: boolean, highlight: string | null }) {
    return (
        <div className={`
            relative p-3 rounded-lg border-2 transition-all duration-300
            ${active ? 'border-amber-400 bg-slate-800' : 'border-slate-700 bg-slate-800/30'}
        `}>
            <div className="flex justify-between items-start mb-2">
                <div>
                    <span className="font-bold text-sm text-slate-300 block">{name}</span>
                    <span className="text-xs font-mono text-slate-400 block">{desc}</span>
                </div>
                <span className="text-xs font-mono text-slate-500 mt-0.5">{data.length}/{size} Slots</span>
            </div>

            <div className="flex gap-2 h-10">
                {Array.from({ length: size }).map((_, i) => {
                    const block = data[i];
                    const isTarget = block && block.id === highlight && active;
                    return (
                        <div key={i} className={`
                            flex-1 rounded border flex items-center justify-center text-xs font-medium transition-all
                            ${block
                                ? `${color} border-transparent text-black`
                                : 'bg-slate-900/50 border-slate-700 text-slate-600'
                            }
                            ${isTarget ? 'ring-2 ring-white scale-105' : ''}
                        `}>
                            {block ? block.value : <span className="opacity-20">Empty</span>}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
