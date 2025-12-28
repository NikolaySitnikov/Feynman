import { useState } from 'react';
import { motion } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Cpu as CpuIcon, Play, RefreshCw, ArrowRight, Database, Calculator } from 'lucide-react';

type RegisterTokens = {
    A: number;
    B: number;
};

type Instruction = {
    id: number;
    code: string;
    description: string;
    execute: (regs: RegisterTokens) => RegisterTokens;
};

const PROGRAM: Instruction[] = [
    {
        id: 0,
        code: "MOV A, 5",
        description: "Load number 5 into Register A",
        execute: (regs) => ({ ...regs, A: 5 })
    },
    {
        id: 1,
        code: "MOV B, 3",
        description: "Load number 3 into Register B",
        execute: (regs) => ({ ...regs, B: 3 })
    },
    {
        id: 2,
        code: "ADD A, B",
        description: "Add value of B to A",
        execute: (regs) => ({ ...regs, A: regs.A + regs.B })
    },
    {
        id: 3,
        code: "SUB A, 2",
        description: "Subtract number 2 from A",
        execute: (regs) => ({ ...regs, A: regs.A - 2 })
    }
];

export function Cpu({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    const [pc, setPc] = useState<number>(0); // Program Counter
    const [registers, setRegisters] = useState<RegisterTokens>({ A: 0, B: 0 });
    const [isExecuting, setIsExecuting] = useState(false);
    const [highlightAlu, setHighlightAlu] = useState(false);

    const reset = () => {
        setPc(0);
        setRegisters({ A: 0, B: 0 });
        setIsExecuting(false);
        setHighlightAlu(false);
    };

    const step = () => {
        if (pc >= PROGRAM.length) return;

        setIsExecuting(true);

        // Simulate "Fetch-Decode-Execute" delay visually
        setTimeout(() => {
            const instruction = PROGRAM[pc];

            // Highlight ALU for math ops
            if (instruction.code.startsWith('ADD') || instruction.code.startsWith('SUB')) {
                setHighlightAlu(true);
                setTimeout(() => setHighlightAlu(false), 400);
            }

            setRegisters(prev => instruction.execute(prev));
            setPc(prev => prev + 1);
            setIsExecuting(false);
        }, 500);
    };

    const explanation = (
        <div className="space-y-6">
            <p>
                The <strong>Central Processing Unit (CPU)</strong> is the "brain" of the computer.
                Everything you do—from moving the mouse to playing a game—is broken down into millions of tiny, simple instructions that the CPU executes one by one at lightning speed.
            </p>
            <p>
                A CPU has three main jobs:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-2">
                <li><strong>Fetch</strong>: Get the next instruction from memory.</li>
                <li><strong>Decode</strong>: Figure out what the instruction means.</li>
                <li><strong>Execute</strong>: Do the work (like adding numbers or moving data).</li>
            </ul>
            <p>
                To do this fast, the CPU has its own super-fast memory locations called <strong>Registers</strong> (like <code>A</code> and <code>B</code> in our example).
            </p>
            <div className="bg-purple-500/10 border-l-4 border-purple-500 p-4 rounded-r-lg">
                <p className="text-sm text-purple-200">
                    <strong>Operands:</strong> Instructions work with data.
                    This data can come from a Register (like variable <code>B</code>) or be a raw number written directly in the code (called an <strong>Immediate Value</strong>, like <code>5</code> or <code>2</code>).
                </p>
            </div>
            <div className="bg-green-500/10 border-l-4 border-green-500 p-4 rounded-r-lg">
                <p className="text-sm text-green-200">
                    <strong>The Program Counter (PC):</strong> You'll see a green number called "PC" in the visual.
                    It keeps track of <em>which instruction</em> to run next. In real CPUs, "JUMP" instructions let the PC loop back to the start, allowing programs to run forever!
                </p>
            </div>
            <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-sm text-blue-200">
                    <strong>Note:</strong> Real CPUs run billions of instructions per second (Gigahertz).
                    Our simulation runs one at a time so you can see what's happening!
                </p>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-8">
            {/* Top Area: The "CPU" */}
            <div className="flex-1 relative bg-gray-900/50 rounded-2xl border border-white/10 p-6 flex flex-col items-center justify-center gap-8 overflow-hidden min-h-[300px]">
                {/* Decorative motherboard lines */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white" />
                    <div className="absolute top-0 left-1/2 h-full w-[1px] bg-white" />
                    <div className="absolute top-1/2 left-1/2 w-32 h-32 -translate-x-1/2 -translate-y-1/2 border border-white rounded-full" />
                </div>

                {/* The Chip */}
                <div className="relative z-10 bg-gray-800 border-2 border-gray-600 rounded-xl p-8 w-full max-w-lg shadow-2xl flex flex-col gap-6">
                    <div className="flex items-center justify-between border-b border-gray-700 pb-4">
                        <div className="flex items-center gap-2">
                            <CpuIcon className="w-6 h-6 text-purple-400" />
                            <span className="font-bold text-gray-200 tracking-widest">INTEL 4004 (Simulated)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${isExecuting ? 'bg-green-400 animate-pulse' : 'bg-gray-600'}`} />
                            <span className="text-xs font-mono text-gray-500">{isExecuting ? 'BUSY' : 'IDLE'}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {/* ALU */}
                        <div className={`
                            col-span-2 sm:col-span-1 bg-gray-900/80 rounded-lg p-4 border transition-colors duration-300 flex flex-col items-center justify-center gap-2
                            ${highlightAlu ? 'border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.3)]' : 'border-gray-700'}
                        `}>
                            <Calculator className={`w-8 h-8 ${highlightAlu ? 'text-yellow-400' : 'text-gray-600'}`} />
                            <span className="text-xs font-mono text-gray-500">ALU (Math)</span>
                        </div>

                        {/* Control Unit / PC */}
                        <div className="col-span-2 sm:col-span-1 bg-gray-900/80 rounded-lg p-4 border border-gray-700 flex flex-col items-center justify-center gap-2">
                            <div className="text-2xl font-mono font-bold text-green-400">{pc}</div>
                            <span className="text-xs font-mono text-gray-500">Program Counter</span>
                        </div>
                    </div>

                    {/* Registers */}
                    <div className="space-y-2">
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Internal Registers</span>
                        <div className="grid grid-cols-2 gap-4">
                            <RegisterBox name="A" value={registers.A} active={isExecuting} />
                            <RegisterBox name="B" value={registers.B} active={isExecuting} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Area: User Controls & Program */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Program Listing */}
                <div className="md:col-span-2 bg-black/40 rounded-xl border border-white/10 p-4 flex flex-col min-h-[200px]">
                    <div className="flex items-center gap-2 mb-3 text-sm text-gray-400 uppercase tracking-wider font-semibold border-b border-white/5 pb-2">
                        <Database className="w-4 h-4" />
                        Program Memory
                    </div>
                    <div className="flex-1 space-y-1 font-mono text-sm">
                        {PROGRAM.map((inst, index) => (
                            <div
                                key={inst.id}
                                className={`
                                    flex items-center gap-4 p-2 rounded transition-colors
                                    ${index === pc
                                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                        : index < pc
                                            ? 'text-gray-600'
                                            : 'text-gray-400'
                                    }
                                `}
                            >
                                <span className="w-8 text-left opacity-50 pl-2">{index}</span>
                                <span className="font-bold w-24">{inst.code}</span>
                                <span className="hidden sm:inline text-xs opacity-70 italic">// {inst.description}</span>
                                {index === pc && (
                                    <motion.div
                                        layoutId="pc-pointer"
                                        className="ml-auto"
                                    >
                                        <ArrowRight className="w-4 h-4" />
                                    </motion.div>
                                )}
                            </div>
                        ))}
                        {pc >= PROGRAM.length && (
                            <div className="p-2 text-green-400 font-bold italic text-center opacity-80">
                                -- Program Halted --
                            </div>
                        )}
                    </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col justify-center gap-4 bg-white/5 rounded-xl border border-white/10 p-6">
                    <button
                        onClick={step}
                        disabled={isExecuting || pc >= PROGRAM.length}
                        className={`
                            flex items-center justify-center gap-2 p-4 rounded-xl font-bold text-lg shadow-lg transition-all
                            ${pc >= PROGRAM.length
                                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                : 'bg-purple-600 hover:bg-purple-500 text-white hover:scale-105 active:scale-95'
                            }
                        `}
                    >
                        <Play className="w-5 h-5 fill-current" />
                        {pc >= PROGRAM.length ? 'Finished' : 'Step'}
                    </button>

                    <button
                        onClick={reset}
                        className="flex items-center justify-center gap-2 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium transition-colors border border-gray-700"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Reset
                    </button>

                    <div className="text-center">
                        <p className="text-xs text-gray-500 mt-2">
                            Press <strong>Step</strong> to execute the next instruction.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="The CPU"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.2 Computer Architecture"]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={reset}
            experiments={[
                "Watch the Program Counter (PC) increase after every step. It keeps track of 'where we are'.",
                "Notice how MOV instructions just change values, but ADD/SUB instructions make the ALU flash.",
                "Does the PC go on forever? In this demo, it stops at 4. Real CPUs use JUMP instructions to loop back and run code indefinitely."
            ]}
        />
    );
}

function RegisterBox({ name, value, active }: { name: string, value: number, active: boolean }) {
    return (
        <div className="bg-black/40 rounded border border-gray-700 p-2 flex items-center justify-between">
            <span className="text-gray-500 font-bold px-2 border-r border-gray-700">{name}</span>
            <span className={`font-mono text-lg transition-colors duration-300 ${active ? 'text-purple-300' : 'text-purple-400'}`}>
                {value}
            </span>
        </div>
    );
}
