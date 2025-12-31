import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Box, Layers, Zap, Clock } from 'lucide-react';

interface Task {
    id: string;
    duration: number; // in ms
    progress: number;
    assignedCore: number | null; // Core index or null if in queue
    color: string;
    name: string;
}

const COLORS = [
    'bg-blue-500',
    'bg-purple-500',
    'bg-green-500',
    'bg-amber-500',
    'bg-pink-500',
    'bg-cyan-500'
];

const TASK_NAMES = ['Render UI', 'Calc Physics', 'Network Req', 'Disk Write', 'Audio Proc', 'AI Logic'];

export default function CPUCoresVisualizer() {
    const [numCores, setNumCores] = useState(1);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isRunning, setIsRunning] = useState(false);
    const [timeElapsed, setTimeElapsed] = useState(0);

    // Initial setup
    useEffect(() => {
        resetSimulation();
    }, [numCores]);

    const resetSimulation = useCallback(() => {
        setIsRunning(false);
        setTimeElapsed(0);

        // Generate initial tasks
        const newTasks: Task[] = Array.from({ length: 12 }).map((_, i) => ({
            id: `task-${i}`,
            duration: 2000 + Math.random() * 1000, // 2-3 seconds per task
            progress: 0,
            assignedCore: null,
            color: COLORS[i % COLORS.length],
            name: TASK_NAMES[i % TASK_NAMES.length]
        }));
        setTasks(newTasks);
    }, []);

    // Simulation Tick
    useEffect(() => {
        if (!isRunning) return;

        const tickRate = 50; // ms
        const interval = setInterval(() => {
            setTimeElapsed(prev => prev + tickRate);

            setTasks(prevTasks => {
                const nextTasks = [...prevTasks];
                const activeCores = new Set<number>();

                // Identify currently busy cores
                nextTasks.forEach(task => {
                    if (task.assignedCore !== null && task.progress < 100) {
                        activeCores.add(task.assignedCore);
                    }
                });

                // Assign waiting tasks to free cores
                for (let i = 0; i < numCores; i++) {
                    if (!activeCores.has(i)) {
                        const nextTaskIndex = nextTasks.findIndex(t => t.assignedCore === null && t.progress < 100);
                        if (nextTaskIndex !== -1) {
                            nextTasks[nextTaskIndex].assignedCore = i;
                            activeCores.add(i);
                        }
                    }
                }

                // Update progress for active tasks
                let allDone = true;
                nextTasks.forEach(task => {
                    if (task.assignedCore !== null && task.progress < 100) {
                        const progressIncrement = (tickRate / task.duration) * 100;
                        task.progress = Math.min(100, task.progress + progressIncrement);
                        allDone = false;
                    } else if (task.progress < 100) {
                        allDone = false;
                    }
                });

                if (allDone && nextTasks.length > 0) {
                    setIsRunning(false);
                }

                return nextTasks;
            });

        }, tickRate);

        return () => clearInterval(interval);
    }, [isRunning, numCores]);

    const finishedCount = tasks.filter(t => t.progress >= 100).length;

    return (
        <div className="flex flex-col gap-6 p-6">

            {/* Top Bar: Controls & Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Core Selector */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex flex-col gap-3">
                    <h3 className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <Box className="w-4 h-4 text-blue-400" />
                        CPU Cores
                    </h3>
                    <div className="flex gap-2 bg-black/40 p-1 rounded-lg">
                        {[1, 2, 4].map(count => (
                            <button
                                key={count}
                                onClick={() => !isRunning && setNumCores(count)}
                                disabled={isRunning}
                                className={`flex-1 py-1 px-3 rounded-md text-sm font-medium transition-all ${numCores === count
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-50'
                                    }`}
                            >
                                {count} {count === 1 ? 'Core' : 'Cores'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Status Panel */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex items-center justify-between col-span-1 md:col-span-2">
                    <div className="flex flex-col gap-1">
                        <span className="text-xs text-slate-400 uppercase tracking-wider">Elapsed Time</span>
                        <div className="flex items-end gap-2">
                            <span className="text-2xl font-mono text-white font-bold">
                                {(timeElapsed / 1000).toFixed(1)}s
                            </span>
                            {finishedCount === tasks.length && tasks.length > 0 && (
                                <span className="text-xs text-green-400 mb-1">Done!</span>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 text-right">
                        <span className="text-xs text-slate-400 uppercase tracking-wider">Tasks Completed</span>
                        <span className="text-2xl font-mono text-white font-bold">
                            {finishedCount} <span className="text-slate-500">/</span> {tasks.length}
                        </span>
                    </div>

                    <div className="h-full w-px bg-white/10 mx-4" />

                    <div className="flex gap-3">
                        {!isRunning && finishedCount < tasks.length ? (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setIsRunning(true)}
                                className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-400 text-black flex items-center justify-center shadow-lg shadow-green-500/20"
                            >
                                <Play className="w-6 h-6 fill-current" />
                            </motion.button>
                        ) : (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={resetSimulation}
                                className="w-12 h-12 rounded-full bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center"
                            >
                                <RotateCcw className="w-5 h-5" />
                            </motion.button>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Viz Area */}
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 rounded-xl border border-white/10 overflow-hidden min-h-[400px] flex flex-col md:flex-row">
                <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

                {/* Left: Task Queue */}
                <div className="w-full md:w-1/3 border-r border-white/10 p-6 flex flex-col gap-4 bg-black/20">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-slate-300 flex items-center gap-2">
                            <Layers className="w-4 h-4 text-purple-400" />
                            Task Queue
                        </h3>
                        <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-slate-400">
                            {tasks.filter(t => t.assignedCore === null).length} Waiting
                        </span>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar relative">
                        <AnimatePresence>
                            {tasks.filter(t => t.assignedCore === null).map((task) => (
                                <motion.div
                                    key={task.id}
                                    layoutId={task.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className={`p-3 rounded-lg border border-white/5 bg-white/5 flex items-center gap-3`}
                                >
                                    <div className={`w-3 h-3 rounded-full ${task.color} shadow-[0_0_10px_rgba(0,0,0,0.5)]`} />
                                    <span className="text-sm text-slate-300 font-mono">{task.name}</span>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {tasks.filter(t => t.assignedCore === null).length === 0 && (
                            <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-sm italic">
                                Queue is empty
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Cores */}
                <div className="flex-1 p-6 flex flex-col gap-4">
                    <h3 className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-400" />
                        Processing Units
                    </h3>

                    <div className="flex-1 grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 auto-rows-fr">
                        {Array.from({ length: numCores }).map((_, coreIndex) => {
                            const activeTask = tasks.find(t => t.assignedCore === coreIndex && t.progress < 100);

                            return (
                                <div
                                    key={coreIndex}
                                    className={`relative rounded-xl border-2 transition-colors duration-300 flex flex-col items-center justify-center p-4 gap-4 overflow-hidden ${activeTask
                                        ? 'border-blue-500/50 bg-blue-500/5 shadow-[0_0_30px_-10px_rgba(59,130,246,0.2)]'
                                        : 'border-white/5 bg-white/5'
                                        }`}
                                >
                                    {/* Core Label */}
                                    <div className="absolute top-3 left-3 flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${activeTask ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`} />
                                        <span className="text-xs font-mono text-slate-500">CORE_{coreIndex}</span>
                                    </div>

                                    {/* Active Task Visualization */}
                                    <AnimatePresence mode='wait'>
                                        {activeTask ? (
                                            <motion.div
                                                key={activeTask.id}
                                                layoutId={activeTask.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.5 }}
                                                className="w-full flex flex-col items-center gap-3 z-10"
                                            >
                                                <div className={`w-12 h-12 rounded-lg ${activeTask.color} shadow-lg flex items-center justify-center`}>
                                                    <Clock className="w-6 h-6 text-white/50 animate-spin-slow" />
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-sm font-medium text-white">{activeTask.name}</div>
                                                    <div className="text-xs text-slate-400 font-mono mt-1">
                                                        {Math.round(activeTask.progress)}%
                                                    </div>
                                                </div>

                                                {/* Progress Bar */}
                                                <div className="w-full max-w-[120px] h-1.5 bg-black/40 rounded-full overflow-hidden">
                                                    <motion.div
                                                        className={`h-full ${activeTask.color}`}
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${activeTask.progress}%` }}
                                                        transition={{ duration: 0 }}
                                                    />
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="text-slate-600 text-sm font-mono flex flex-col items-center gap-2"
                                            >
                                                <div className="w-10 h-10 rounded-lg border border-dashed border-slate-700 flex items-center justify-center">
                                                    <span className="text-xs">IDLE</span>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Background Activity Effect */}
                                    {activeTask && (
                                        <div className="absolute inset-0 bg-blue-500/5 animate-pulse pointer-events-none" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <p className="text-center text-slate-400 text-sm italic">
                Notice how adding more cores reduces the total time, but only if there are tasks waiting to be processed!
            </p>
        </div>
    );
}
