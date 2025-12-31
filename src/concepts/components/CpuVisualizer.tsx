import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Cpu as CpuIcon, Calculator, Database, StepForward } from 'lucide-react';
import { ProgramListing, type Instruction } from '../../components/common/ProgramListing';
import { RegisterBox } from '../../components/common/RegisterBox';
import { IconButton } from '../../components/common/IconButton';

// --- Types ---


type RegisterName = 'AX' | 'BX';

type CpuState = {
    pc: number;
    registers: Record<RegisterName, number>;
    currentInstruction: Instruction | null;
    phase: 'IDLE' | 'FETCH' | 'DECODE' | 'EXECUTE';
    aluResult: number | null;
    statusMessage: string;
};

type RunnableInstruction = Instruction & {
    execute: (regs: Record<RegisterName, number>) => { result: number, dest?: RegisterName };
};

// --- Program Definition ---

const PROGRAM: RunnableInstruction[] = [
    {
        id: 0,
        code: "MOV AX, 5",
        description: "Load 5 into AX",
        execute: () => ({ result: 5, dest: 'AX' })
    },
    {
        id: 1,
        code: "MOV BX, 3",
        description: "Load 3 into BX",
        execute: () => ({ result: 3, dest: 'BX' })
    },
    {
        id: 2,
        code: "ADD AX, BX",
        description: "AX = AX + BX",
        execute: (regs) => ({ result: regs.AX + regs.BX, dest: 'AX' })
    },
    {
        id: 3,
        code: "SUB AX, 1",
        description: "AX = AX - 1",
        execute: (regs) => ({ result: regs.AX - 1, dest: 'AX' })
    },
    {
        id: 4,
        code: "MOV BX, AX",
        description: "Copy AX to BX",
        execute: (regs) => ({ result: regs.AX, dest: 'BX' })
    },
    {
        id: 5,
        code: "HLT",
        description: "Stop execution",
        execute: () => ({ result: 0 }) // HLT handled specially
    }
];

export function CpuVisualizer() {
    const [state, setState] = useState<CpuState>({
        pc: 0,
        registers: { AX: 0, BX: 0 },
        currentInstruction: null,
        phase: 'IDLE',
        aluResult: null,
        statusMessage: "Ready to start."
    });

    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1000); // ms per phase
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // --- Control Logic ---

    const reset = () => {
        stop();
        setState({
            pc: 0,
            registers: { AX: 0, BX: 0 },
            currentInstruction: null,
            phase: 'IDLE',
            aluResult: null,
            statusMessage: "CPU Reset. Ready."
        });
    };

    const stop = () => {
        setIsPlaying(false);
        if (timerRef.current) clearTimeout(timerRef.current);
    };

    const nextStep = () => {
        setState(prev => {
            const { pc, registers, phase } = prev;

            // Check for HLT or end of program
            if (pc >= PROGRAM.length) {
                stop();
                return { ...prev, statusMessage: "Program Halted.", phase: 'IDLE' };
            }

            const instruction = PROGRAM[pc];

            switch (phase) {
                case 'IDLE':
                    return { ...prev, phase: 'FETCH', statusMessage: `Fetching instruction at address ${pc}...` };

                case 'FETCH':
                    return {
                        ...prev,
                        currentInstruction: instruction,
                        phase: 'DECODE',
                        statusMessage: `Fetched: ${instruction.code}. Decoding...`
                    };

                case 'DECODE':
                    if (instruction.code === 'HLT') {
                        return {
                            ...prev,
                            phase: 'IDLE',
                            pc: pc + 1,
                            statusMessage: "Halt instruction encountered."
                        };
                    }
                    return {
                        ...prev,
                        phase: 'EXECUTE',
                        statusMessage: `Executing: ${instruction.description}`
                    };

                case 'EXECUTE':
                    // Perform execution
                    const execution = instruction.execute(registers);
                    const newRegisters = { ...registers };
                    if (execution.dest) {
                        newRegisters[execution.dest] = execution.result;
                    }

                    return {
                        ...prev,
                        registers: newRegisters,
                        aluResult: execution.result,
                        pc: pc + 1,
                        phase: 'IDLE', // Or back to FETCH immediately if valid
                        statusMessage: `Result: ${execution.result}. Stored in ${execution.dest || 'nowhere'}.`
                    };

                default:
                    return prev;
            }
        });
    };

    // Auto-play loop
    useEffect(() => {
        if (isPlaying) {
            timerRef.current = setTimeout(() => {
                // If we are IDLE and ready to move, move to FETCH.
                // If we successfully finished EXECUTE, we are IDLE again, so we automatically continue.
                // We need to handle the state transition carefully.
                // The current nextStep logic goes IDLE -> IDLE (after EXECUTE puts it to IDLE).
                // Wait, logic above: EXECUTE -> returns phase: 'IDLE'.
                // So on next tick, cases IDLE -> FETCH.
                nextStep();
            }, speed);
        }
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [isPlaying, state.phase, speed]); // Depend on phase so it triggers next step after render

    // --- UI Helpers ---

    const isPhase = (p: string) => state.phase === p;

    return (
        <div className="flex flex-col gap-6 h-full max-w-6xl mx-auto">
            {/* Top Bar: Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5">
                        <div className={`w-2 h-2 rounded-full ${state.phase !== 'IDLE' ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase">{state.phase}</span>
                    </div>
                    <span className="text-sm text-gray-400 font-mono border-l border-white/10 pl-4">
                        PC: <span className="text-white font-bold">{state.pc}</span>
                    </span>
                    <span className="text-sm text-gray-500 italic hidden sm:block">
                        {state.statusMessage}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <IconButton
                        icon={Play}
                        onClick={() => setIsPlaying(!isPlaying)}
                        variant="primary"
                        label={isPlaying ? "Pause" : "Run"}
                    />
                    <IconButton
                        icon={StepForward}
                        onClick={() => { setIsPlaying(false); nextStep(); }}
                        variant="secondary"
                        label="Step"
                    />
                    <IconButton
                        icon={RotateCcw}
                        onClick={reset}
                        variant="secondary"
                        label="Reset"
                    />
                </div>
            </div>

            {/* Main Visualizer Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-[500px]">

                {/* LEFT: Program MEMORY */}
                <div className="lg:col-span-3 flex flex-col gap-2">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Memory</h3>
                    <ProgramListing
                        instructions={PROGRAM}
                        currentLine={state.pc}
                        className="h-full shadow-xl"
                    />
                </div>

                {/* MIDDLE: CPU Internals */}
                <div className="lg:col-span-9 flex flex-col gap-2">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Central Processing Unit</h3>

                    <div className="flex-1 bg-black/40 rounded-3xl border border-white/10 p-8 relative overflow-hidden backdrop-blur-sm shadow-2xl">
                        {/* Background Circuit Grid */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

                        <div className="relative z-10 grid grid-cols-2 gap-12 h-full">

                            {/* Control Unit */}
                            <motion.div
                                animate={{
                                    scale: isPhase('FETCH') || isPhase('DECODE') ? 1.05 : 1,
                                    borderColor: isPhase('FETCH') || isPhase('DECODE') ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.05)'
                                }}
                                className={`
                                flex flex-col items-center justify-center gap-4 p-6 rounded-2xl border-2 transition-colors duration-300
                                ${isPhase('FETCH') || isPhase('DECODE') ? 'bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.15)]' : 'bg-gray-900/50'}
                            `}>
                                <div className="text-center">
                                    <div className="mb-2 inline-flex p-3 rounded-xl bg-blue-500/20 text-blue-400">
                                        <CpuIcon className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-200">Control Unit</h4>
                                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-bold">
                                        {isPhase('FETCH') ? 'Fetching...' : isPhase('DECODE') ? 'Decoding...' : 'Idle'}
                                    </p>
                                </div>

                                {/* Instruction Register Display */}
                                <div className="w-full bg-black/50 p-3 rounded-lg border border-white/10">
                                    <span className="text-[10px] text-gray-500 uppercase block mb-1">Instruction Register</span>
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={state.currentInstruction?.id || 'none'}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -5 }}
                                            className="font-mono text-blue-300 text-center text-lg h-7"
                                        >
                                            {state.currentInstruction?.code || "---"}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </motion.div>

                            {/* ALU */}
                            <motion.div
                                animate={{
                                    scale: isPhase('EXECUTE') ? 1.05 : 1,
                                    borderColor: isPhase('EXECUTE') ? 'rgba(234,179,8,0.5)' : 'rgba(255,255,255,0.05)'
                                }}
                                className={`
                                flex flex-col items-center justify-center gap-4 p-6 rounded-2xl border-2 transition-colors duration-300
                                ${isPhase('EXECUTE') ? 'bg-yellow-500/10 shadow-[0_0_30px_rgba(234,179,8,0.15)]' : 'bg-gray-900/50'}
                            `}>
                                <div className="text-center">
                                    <div className="mb-2 inline-flex p-3 rounded-xl bg-yellow-500/20 text-yellow-400">
                                        <Calculator className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-200">ALU</h4>
                                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-bold">Arithmetic Logic Unit</p>
                                </div>

                                <div className="w-full bg-black/50 p-3 rounded-lg border border-white/10 text-center">
                                    <span className="text-[10px] text-gray-500 uppercase block mb-1">Last Operation</span>
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={isPhase('EXECUTE') && state.currentInstruction ? state.currentInstruction.id : 'none'}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="font-mono text-yellow-300 text-lg h-7"
                                        >
                                            {isPhase('EXECUTE') && state.currentInstruction ? state.currentInstruction.code : "---"}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </motion.div>

                            {/* Registers */}
                            <div className="col-span-2 bg-gray-900/50 rounded-2xl border border-white/5 p-6 flex flex-col gap-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Database className="w-4 h-4 text-purple-400" />
                                    <span className="text-sm font-bold text-gray-300 uppercase tracking-wider">Registers</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <RegisterBox
                                        name="AX"
                                        value={state.registers.AX}
                                        active={isPhase('EXECUTE') && state.currentInstruction?.code.includes('AX') || false}
                                        color="text-purple-300"
                                    />
                                    <RegisterBox
                                        name="BX"
                                        value={state.registers.BX}
                                        active={isPhase('EXECUTE') && state.currentInstruction?.code.includes('BX') || false}
                                        color="text-purple-300"
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* Speed Control */}
            <div className="flex items-center justify-end gap-2 text-xs text-gray-500">
                <span>Speed:</span>
                <input
                    type="range"
                    min="100"
                    max="2000"
                    step="100"
                    // Invert value so Right is "Fast" (Low Delay)
                    value={2100 - speed}
                    onChange={(e) => setSpeed(2100 - Number(e.target.value))}
                    className="accent-purple-500 cursor-pointer"
                />
                <span className="w-16 text-right font-mono">
                    {speed < 500 ? "Fast" : speed > 1500 ? "Slow" : `${speed}ms`}
                </span>
            </div>
        </div>
    );
}
