import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Box, Cpu, Database } from 'lucide-react';
import { IconButton } from '../../components/common/IconButton';

type InstructionType = 'compute' | 'memory';

interface Instruction {
    id: string;
    type: InstructionType;
    threadId: 0 | 1;
}



export default function HardwareThreadsVisualizer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isHyperThreading, setIsHyperThreading] = useState(false);
    const [activeThread, setActiveThread] = useState<0 | 1>(0);
    const [processedCount, setProcessedCount] = useState(0);
    const [cpuState, setCpuState] = useState<'idle' | 'processing' | 'waiting'>('idle');
    const [currentInstruction, setCurrentInstruction] = useState<Instruction | null>(null);
    const [blockedThreads, setBlockedThreads] = useState<number[]>([]);

    // Queues for each thread
    const [queue0, setQueue0] = useState<Instruction[]>([]);
    const [queue1, setQueue1] = useState<Instruction[]>([]);

    const processingRef = useRef(false);
    const threadBlockedUntil = useRef<{ [key: number]: number }>({ 0: 0, 1: 0 });

    // Initial population
    useEffect(() => {
        resetSimulation();
    }, []);

    const generateQueue = (threadId: 0 | 1) => {
        return Array.from({ length: 20 }).map((_, i) => ({
            id: `t${threadId}-${i}-${Math.random()}`,
            type: (Math.random() > 0.7 ? 'memory' : 'compute') as InstructionType,
            threadId
        }));
    };

    const resetSimulation = () => {
        setIsPlaying(false);
        setProcessedCount(0);
        setCpuState('idle');
        setCurrentInstruction(null);
        setActiveThread(0);
        setQueue0(generateQueue(0));
        setQueue1(generateQueue(1));
        setBlockedThreads([]);
        processingRef.current = false;
        threadBlockedUntil.current = { 0: 0, 1: 0 };
    };

    // Main Loop
    useEffect(() => {
        if (!isPlaying) return;

        const processLoop = async () => {
            if (processingRef.current) return;

            const now = Date.now();

            // 1. Update Blocked States (Visuals)
            setBlockedThreads(prev => {
                const stillBlocked = Object.keys(threadBlockedUntil.current)
                    .map(Number)
                    .filter(tid => threadBlockedUntil.current[tid] > now);
                return stillBlocked;
            });


            // 2. Select Thread
            let candidates: (0 | 1)[] = [activeThread];
            if (isHyperThreading) {
                // In HT, we can switch. Prefer activeThread, but check others too.
                candidates = activeThread === 0 ? [0, 1] : [1, 0];
            }

            let selectedThread: 0 | 1 | null = null;
            let instruction: Instruction | undefined = undefined;

            for (const tid of candidates) {
                if (threadBlockedUntil.current[tid] > now) continue; // Skip blocked threads

                const q = tid === 0 ? queue0 : queue1;
                if (q.length > 0) {
                    selectedThread = tid;
                    instruction = q[0];
                    break;
                }
            }

            // Stop if queues empty
            if (!instruction && queue0.length === 0 && queue1.length === 0) {
                setIsPlaying(false);
                return;
            }

            // If no instruction found but thread was ready, maybe queue empty? check logic
            // If queues empty, we handled above. If threads blocked, we handled below.

            // If no thread is ready (both blocked or empty), allow idle waiting
            if (selectedThread === null || !instruction) {
                // Determine visuals
                const isAnyBlocked = threadBlockedUntil.current[0] > now || threadBlockedUntil.current[1] > now;
                setCpuState(isAnyBlocked ? 'waiting' : 'idle');
                return;
            }

            // 3. EXECUTE
            processingRef.current = true;
            setActiveThread(selectedThread);

            // Pop queue
            if (selectedThread === 0) setQueue0(prev => prev.slice(1));
            else setQueue1(prev => prev.slice(1));

            setCurrentInstruction(instruction);
            setCpuState('processing');

            // Execution Time (CPU is busy)
            await new Promise(r => setTimeout(r, 800));

            // Post-Execution
            if (instruction.type === 'memory') {
                setProcessedCount(c => c + 1);
                setCurrentInstruction(null);

                if (isHyperThreading) {
                    // Non-blocking wait: Mark thread blocked, release CPU immediately
                    const waitTime = 3000; // Longer wait to make switching obvious
                    threadBlockedUntil.current[selectedThread] = Date.now() + waitTime;
                    setBlockedThreads(prev => [...prev, selectedThread!]);

                    // Small penalty context switch?
                    await new Promise(r => setTimeout(r, 200));

                    setCpuState('idle'); // Ready for next tick to pick other thread
                    processingRef.current = false;
                } else {
                    // Blocking wait: CPU holds lock
                    setCpuState('waiting');
                    setBlockedThreads([selectedThread]);
                    threadBlockedUntil.current[selectedThread] = Date.now() + 1500;

                    await new Promise(r => setTimeout(r, 1500));

                    setCpuState('idle');
                    setBlockedThreads([]);
                    processingRef.current = false;
                }

            } else {
                setProcessedCount(c => c + 1);
                setCpuState('idle');
                setCurrentInstruction(null);
                processingRef.current = false;
            }
        };

        const interval = setInterval(processLoop, 50); // Faster tick
        return () => clearInterval(interval);
    }, [isPlaying, isHyperThreading, activeThread, queue0, queue1]);


    return (
        <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto">
            {/* Header / Controls */}
            <div className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6">

                <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-500/20 rounded-xl">
                        <Cpu className="w-8 h-8 text-purple-400" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">Instruction Pipeline</h3>
                        <p className="text-gray-400 text-sm">
                            Processed: <span className="text-white font-mono">{processedCount}</span> blocks
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {/* Mode Toggle */}
                    <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
                        <button
                            onClick={() => { resetSimulation(); setIsHyperThreading(false); }}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${!isHyperThreading
                                ? 'bg-blue-600 text-white shadow-lg'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Single Thread
                        </button>
                        <button
                            onClick={() => { resetSimulation(); setIsHyperThreading(true); }}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${isHyperThreading
                                ? 'bg-purple-600 text-white shadow-lg'
                                : 'text-gray-400 hover:text-white'
                                }`}
                            disabled={isPlaying && !isHyperThreading && processedCount > 0} // Disable changing mode mid-run for clarity? maybe better to allow reset first
                        >
                            Hyper-Threading
                        </button>
                    </div>

                    <div className="w-px h-8 bg-white/10 mx-2" />

                    <IconButton
                        icon={isPlaying ? Pause : Play}
                        onClick={() => setIsPlaying(!isPlaying)}
                        variant="primary"
                        label={isPlaying ? "Pause" : "Start"}
                    />
                    <IconButton
                        icon={RotateCcw}
                        onClick={resetSimulation}
                        variant="secondary"
                        title="Reset"
                    />
                </div>
            </div>

            {/* Visualization Area */}
            <div className="relative h-[500px] bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-white/10 overflow-hidden flex">

                {/* Thread 1 Lane */}
                <ThreadLane
                    queue={queue0}
                    isActive={activeThread === 0 && cpuState !== 'idle'}
                    isWaiting={blockedThreads.includes(0)}
                    color="blue"
                    title="Thread A (Process 1)"
                />

                {/* Central CPU Core */}
                <div className="w-48 bg-black/50 border-x border-white/10 flex flex-col items-center justify-center relative z-10">
                    <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none" />

                    {/* CPU Core Representation */}
                    <div className={`
                        w-32 h-32 rounded-2xl border-2 flex items-center justify-center flex-col gap-2 transition-all duration-300
                        ${cpuState === 'processing' ? 'border-green-500 bg-green-500/10 shadow-[0_0_30px_rgba(34,197,94,0.3)]' : ''}
                        ${cpuState === 'waiting' && !isHyperThreading ? 'border-red-500 bg-red-500/10' : ''}
                        ${cpuState === 'idle' ? 'border-gray-700 bg-gray-800/50' : ''}
                    `}>
                        <Cpu className={`w-12 h-12 transition-colors ${cpuState === 'processing' ? 'text-green-400 animate-pulse' :
                            cpuState === 'waiting' ? 'text-red-400' : 'text-gray-600'
                            }`} />
                        <span className="text-xs font-mono font-bold uppercase text-gray-400">
                            {cpuState === 'processing' ? 'EXECUTING' :
                                cpuState === 'waiting' ? 'WAITING' : 'IDLE'}
                        </span>
                    </div>

                    {/* Active Instruction Processing Animation */}
                    <AnimatePresence>
                        {currentInstruction && (
                            <motion.div
                                key={currentInstruction.id}
                                initial={{ y: -50, opacity: 0, scale: 0.5 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                exit={{ y: 50, opacity: 0, scale: 0.5 }}
                                className={`mt-8 p-3 rounded-lg border flex items-center gap-2
                                    ${currentInstruction.threadId === 0
                                        ? 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                                        : 'bg-purple-500/20 border-purple-500/50 text-purple-300'}
                                `}
                            >
                                {currentInstruction.type === 'compute' ? <Box className="w-4 h-4" /> : <Database className="w-4 h-4" />}
                                <span className="font-mono text-sm">
                                    {currentInstruction.type.toUpperCase()}
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Thread 2 Lane */}
                <ThreadLane
                    queue={queue1}
                    isActive={activeThread === 1 && cpuState !== 'idle'}
                    isWaiting={blockedThreads.includes(1)}
                    color="purple"
                    isDisabled={!isHyperThreading}
                    title="Thread B (Process 2)"
                />

            </div>

            {/* Legend / Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl border border-white/5 bg-white/5 transition-opacity ${isHyperThreading ? 'opacity-100' : 'opacity-50'}`}>
                    <h4 className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Utilization</h4>
                    <div className="text-3xl font-bold text-white flex items-end gap-2">
                        {isHyperThreading ? "~95%" : "~55%"}
                        <span className="text-sm font-normal text-gray-500 mb-1">Efficiency</span>
                    </div>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                    <h4 className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Wait States</h4>
                    <div className="text-sm text-gray-300">
                        Red Blocks (<Database className="w-3 h-3 inline mx-1" />) force the CPU to wait for memory (RAM).
                        {!isHyperThreading && " Without HT, the CPU sits idle."}
                        {isHyperThreading && " With HT, the CPU switches to the other thread instantaneously."}
                    </div>
                </div>
            </div>

        </div>
    );
}

function ThreadLane({
    queue,
    isActive,
    isWaiting,
    color,
    isDisabled = false,
    title
}: {
    queue: Instruction[],
    isActive: boolean;
    isWaiting: boolean;
    color: 'blue' | 'purple',
    isDisabled?: boolean,
    title: string
}) {
    const bgColor = color === 'blue' ? 'bg-blue-500/5' : 'bg-purple-500/5';

    return (
        <div className={`flex-1 relative flex flex-col items-center py-6 transition-all duration-500 ${isDisabled ? 'opacity-20 grayscale' : 'opacity-100'} ${bgColor}`}>
            <div className="mb-6 text-center">
                <h4 className={`text-sm font-bold uppercase tracking-widest ${color === 'blue' ? 'text-blue-400' : 'text-purple-400'}`}>
                    {title}
                </h4>
                <div className={`h-1 w-12 mx-auto mt-2 rounded-full ${isActive ? 'bg-white shadow-[0_0_15px_white]' : 'bg-white/10'}`} />
            </div>

            {/* Instruction Queue Visualization */}
            <div className="w-full flex-1 relative overflow-hidden px-8">
                <AnimatePresence mode="popLayout">
                    {queue.slice(0, 7).map((instruction, index) => (
                        <motion.div
                            layout
                            key={instruction.id}
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1 - index * 0.15, y: index * 60, scale: 1 - index * 0.05 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className={`
                                absolute top-0 left-0 right-0 h-12 mx-auto max-w-[180px]
                                rounded-lg border flex items-center justify-between px-4
                                shadow-lg backdrop-blur-md
                                ${color === 'blue'
                                    ? 'bg-blue-500/10 border-blue-500/30 text-blue-200'
                                    : 'bg-purple-500/10 border-purple-500/30 text-purple-200'}
                                ${instruction.type === 'memory' ? 'border-dashed' : ''}
                            `}
                        >
                            <div className="flex items-center gap-2">
                                {instruction.type === 'compute'
                                    ? <Box className="w-4 h-4 opacity-70" />
                                    : <Database className="w-4 h-4 opacity-70" />}
                                <span className="font-mono text-xs font-bold uppercase">
                                    {instruction.type}
                                </span>
                            </div>
                            <span className="text-xs opacity-30 font-mono">#{instruction.id.split('-')[1]}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Empty State */}
                {queue.length === 0 && !isDisabled && (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-sm font-mono">
                        QUEUE EMPTY
                    </div>
                )}
            </div>

            {/* Waiting Indicator overlay */}
            {isWaiting && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-red-500/10 flex items-center justify-center backdrop-blur-[2px] z-20"
                >
                    <div className="bg-red-900/80 text-red-200 px-4 py-2 rounded-lg border border-red-500/50 shadow-xl font-bold flex items-center gap-2">
                        <Database className="w-4 h-4 animate-bounce" />
                        Fetching Data...
                    </div>
                </motion.div>
            )}
        </div>
    );
}
