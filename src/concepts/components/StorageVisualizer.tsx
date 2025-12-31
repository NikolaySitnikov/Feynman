import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, HardDrive, Zap, Database, Timer } from 'lucide-react';

interface DriveStats {
    name: string;
    icon: React.FC<any>;
    color: string;
    description: string;
    seekTime: number; // ms to start
    speed: number;    // units per tick
    type: 'mechanical' | 'flash' | 'nvme';
}

const DRIVES: DriveStats[] = [
    {
        name: "HDD (Hard Disk Drive)",
        icon: HardDrive,
        color: "text-amber-500",
        description: "Spinning platters + moving arm. Physical movement = SLOW.",
        seekTime: 2000,
        speed: 0.5,
        type: 'mechanical'
    },
    {
        name: "SATA SSD (Solid State)",
        icon: Database,
        color: "text-blue-500",
        description: "Flash memory over legacy cable. No moving parts.",
        seekTime: 200,
        speed: 2.5,
        type: 'flash'
    },
    {
        name: "NVMe (Non-Volatile Memory)",
        icon: Zap,
        color: "text-purple-500",
        description: "Flash memory directly on the motherboard PCIe fast lane.",
        seekTime: 10,
        speed: 8,
        type: 'nvme'
    }
];

export default function StorageVisualizer() {
    const [isRacing, setIsRacing] = useState(false);
    const [finished, setFinished] = useState(false);

    // State for UI rendering
    const [progress, setProgress] = useState([0, 0, 0]);
    const [status, setStatus] = useState(["Waiting", "Waiting", "Waiting"]);
    const [elapsed, setElapsed] = useState([0, 0, 0]);

    // Refs for animation logic (avoids stale closures)
    const requestRef = useRef<number>();
    const startTimeRef = useRef<number | undefined>(undefined);
    const progressRef = useRef([0, 0, 0]);

    const startRace = () => {
        setIsRacing(true);
        setFinished(false);
        setProgress([0, 0, 0]);
        setStatus(["Seeking...", "Seeking...", "Seeking..."]);
        setElapsed([0, 0, 0]);

        // Reset refs
        progressRef.current = [0, 0, 0];
        startTimeRef.current = undefined;

        requestRef.current = requestAnimationFrame(animate);
    };

    const reset = () => {
        setIsRacing(false);
        setFinished(false);
        setProgress([0, 0, 0]);
        setStatus(["Waiting", "Waiting", "Waiting"]);
        setElapsed([0, 0, 0]);
        progressRef.current = [0, 0, 0];
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };

    const animate = (time: number) => {
        if (startTimeRef.current === undefined) startTimeRef.current = time;
        const totalElapsed = time - startTimeRef.current;

        let allFinished = true;
        const currentProgress = [...progressRef.current];
        const newStatus = ["", "", ""];

        DRIVES.forEach((drive, index) => {
            // Check if already finished in previous frame
            if (currentProgress[index] >= 100) {
                newStatus[index] = `Done!`;
                // Actually let's just keep the old status or recalculate? 
                // Simpler: just mark as done. The UI state will hold the final time.
                return;
            }

            allFinished = false;

            // Phase 1: Seeking
            if (totalElapsed < drive.seekTime) {
                newStatus[index] = `Seeking... ${(drive.seekTime - totalElapsed).toFixed(0)}ms`;
            }
            // Phase 2: Transferring
            else {
                const transferTime = totalElapsed - drive.seekTime;
                // speed = units per tick? No, let's make speed relative to time.
                // Let's say 100 units total.
                // speed 0.5 = 0.5% per 16ms frame approx? 
                // Let's use time-based calculation for consistency:
                // progress = transferTime * speed * constant
                const calculatedProgress = Math.min(100, (transferTime * drive.speed) / 10); // Tuned constant

                currentProgress[index] = calculatedProgress;

                if (calculatedProgress < 100) {
                    newStatus[index] = `Transferring... ${calculatedProgress.toFixed(0)}%`;
                } else {
                    // Just finished
                    newStatus[index] = "Done!";
                }
            }
        });

        // Update Refs
        progressRef.current = currentProgress;

        // Update UI
        // We calculate status for UI based on the Ref data we just computed
        const uiStatus = DRIVES.map((_drive, index) => {
            if (currentProgress[index] >= 100) {
                // precise elapsed time at finish would be complex to capture exactly in rAF without storing it
                // We can estimate or just show "Done!"
                // For now let's just show Done
                return "Done!";
            }
            return newStatus[index];
        });

        setProgress(currentProgress);
        setStatus(uiStatus);
        // We only really need final elapsed time
        setElapsed(prev => prev.map((t, i) => currentProgress[i] >= 100 && t === 0 ? totalElapsed : t));

        if (!allFinished) {
            requestRef.current = requestAnimationFrame(animate);
        } else {
            setIsRacing(false);
            setFinished(true);
        }
    };

    // Cleanup
    useEffect(() => {
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, []);

    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-white/10 space-y-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Timer className="w-5 h-5 text-blue-400" />
                        The Storage Race
                    </h3>
                    <p className="text-slate-400 text-sm">
                        Simulating 1GB file transfer. Note the "Seek Time" delay.
                    </p>
                </div>

                <div className="flex gap-2">
                    {!isRacing ? (
                        <button
                            onClick={finished ? reset : startRace}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${finished
                                ? "bg-white/10 text-white hover:bg-white/20"
                                : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20"
                                }`}
                        >
                            {finished ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            {finished ? "Reset" : "Start Race"}
                        </button>
                    ) : (
                        <button
                            disabled
                            className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-slate-400 rounded-lg cursor-not-allowed"
                        >
                            <Play className="w-4 h-4 animate-pulse" />
                            Racing...
                        </button>
                    )}
                </div>
            </div>

            <div className="space-y-6">
                {DRIVES.map((drive, index) => (
                    <div key={drive.name} className="relative group">
                        {/* Drive Info Row */}
                        <div className="flex items-center gap-4 mb-2">
                            <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${drive.color}`}>
                                <drive.icon className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold text-white">{drive.name}</h4>
                                    <span className={`font-mono text-sm ${progress[index] >= 100 ? "text-green-400" : "text-slate-400"
                                        }`}>
                                        {status[index]}
                                        {progress[index] >= 100 && elapsed[index] > 0 && ` (${(elapsed[index] / 1000).toFixed(2)}s)`}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500">{drive.description}</p>
                            </div>
                        </div>

                        {/* Progress Bar Container */}
                        <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
                            <motion.div
                                className="h-full relative"
                                style={{
                                    width: `${progress[index]}%`,
                                    backgroundColor: index === 0 ? '#f59e0b' : index === 1 ? '#3b82f6' : '#a855f7'
                                }}
                            >
                                {/* Glint effect */}
                                {isRacing && progress[index] < 100 && (
                                    <div className="absolute inset-y-0 right-0 w-4 bg-white/50 blur-sm" />
                                )}
                            </motion.div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Explanation of results */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-sm text-blue-200">
                <p>
                    <strong>Why the difference?</strong> The HDD has to physically move a mechanical arm to find data (Seek Time), which takes "forever" in computer time. NVMe connects directly to the CPU's express lanes, eliminating almost all delay.
                </p>
            </div>
        </div>
    );
}
