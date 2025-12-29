import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { RegisterBox } from '../components/common/RegisterBox';
import { ProgramListing, type Instruction } from '../components/common/ProgramListing';
import { Cpu as CpuIcon, Play, Calculator, Database, RotateCcw } from 'lucide-react';

type RegisterTokens = {
    A: number;
    B: number;
};

type RunnableInstruction = Instruction & {
    execute: (regs: RegisterTokens) => RegisterTokens;
};

const PROGRAM: RunnableInstruction[] = [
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

export function Cpu() {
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
            <p className="text-lg text-gray-300 leading-relaxed">
                The <span className="text-white font-bold">CPU</span> executes instructions one by one.
                It follows the <strong>Fetch-Decode-Execute</strong> cycle.
            </p>

            <div className="grid grid-cols-1 gap-4">
                <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-xl">
                    <h4 className="font-bold text-purple-300 mb-2 flex items-center gap-2">
                        <Database className="w-4 h-4" /> Registers
                    </h4>
                    <p className="text-sm text-gray-400">
                        Tiny, super-fast storage spots inside the CPU.
                        We manipulate data here (e.g., <code className="bg-purple-500/20 px-1 rounded text-purple-200">A</code>, <code className="bg-purple-500/20 px-1 rounded text-purple-200">B</code>).
                    </p>
                </div>

                <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl">
                    <h4 className="font-bold text-green-300 mb-2 flex items-center gap-2">
                        <Play className="w-4 h-4" /> Program Counter (PC)
                    </h4>
                    <p className="text-sm text-gray-400">
                        Tracks <em>which instruction</em> to run next. It increments automatically after each step.
                    </p>
                </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-sm text-gray-400">
                <p>
                    <strong>Note:</strong> Real CPUs run billions of steps per second (GHz).
                    Our simulation runs slowly so you can see the magic happen!
                </p>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-8 max-w-5xl mx-auto w-full">
            {/* The Chip Visual */}
            <div className="relative bg-black/20 rounded-3xl border border-white/5 p-8 flex flex-col items-center gap-8 overflow-hidden">
                {/* Decorative circuit lines */}
                <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />

                <div className="relative z-10 w-full max-w-2xl bg-gray-900/80 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-sm">
                    {/* Chip Header */}
                    <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-purple-500/20 p-2 rounded-lg">
                                <CpuIcon className="w-6 h-6 text-purple-400" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white tracking-wide">SIM-CPU 8</h3>
                                <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">8-bit Architecture</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-white/5">
                            <div className={`w-2 h-2 rounded-full transition-colors ${isExecuting ? 'bg-green-500 animate-pulse' : 'bg-red-500/50'}`} />
                            <span className="text-xs font-mono font-bold text-gray-400">{isExecuting ? 'BUSY' : 'IDLE'}</span>
                        </div>
                    </div>

                    {/* Internal Components Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Control Unit */}
                        <div className="flex flex-col gap-3">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Control Unit</span>
                            <div className="bg-black/30 rounded-xl p-4 border border-white/5 flex items-center justify-between">
                                <span className="text-sm text-gray-400 font-bold">Program Counter (PC)</span>
                                <span className="font-mono text-xl font-bold text-green-400">{pc}</span>
                            </div>
                        </div>

                        {/* ALU */}
                        <div className="flex flex-col gap-3">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">ALU</span>
                            <div className={`
                                bg-black/30 rounded-xl p-4 border transition-all duration-300 flex items-center gap-4
                                ${highlightAlu ? 'border-yellow-500/50 bg-yellow-500/10 shadow-[0_0_20px_rgba(234,179,8,0.1)]' : 'border-white/5'}
                             `}>
                                <Calculator className={`w-6 h-6 ${highlightAlu ? 'text-yellow-400' : 'text-gray-600'}`} />
                                <div className="flex flex-col">
                                    <span className={`text-sm font-bold transition-colors ${highlightAlu ? 'text-yellow-200' : 'text-gray-400'}`}>Arithmetic Unit</span>
                                    <span className="text-[10px] text-gray-500">Add / Sub / Logic</span>
                                </div>
                            </div>
                        </div>

                        {/* Register Bank */}
                        <div className="col-span-1 md:col-span-2 flex flex-col gap-3">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">General Purpose Registers</span>
                            <div className="grid grid-cols-2 gap-4">
                                <RegisterBox
                                    name="AX"
                                    value={registers.A}
                                    active={isExecuting} // Simple active state for generic activity
                                    description="Accumulator"
                                    color="text-purple-300"
                                />
                                <RegisterBox
                                    name="BX"
                                    value={registers.B}
                                    active={isExecuting}
                                    description="Base Register"
                                    color="text-blue-300"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Program Listing */}
                <div className="lg:col-span-2">
                    <ProgramListing
                        instructions={PROGRAM}
                        currentLine={pc}
                        className="h-full min-h-[250px]"
                    />
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-4 bg-white/5 rounded-2xl border border-white/10 p-6 h-full justify-center">
                    <button
                        onClick={step}
                        disabled={isExecuting || pc >= PROGRAM.length}
                        className={`
                            w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-3
                            ${pc >= PROGRAM.length
                                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-purple-500/25 active:scale-95'
                            }
                        `}
                    >
                        <Play className="w-5 h-5 fill-current" />
                        {pc >= PROGRAM.length ? 'Program Finished' : 'Execute Step'}
                    </button>

                    <button
                        onClick={reset}
                        className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5 transition-all flex items-center justify-center gap-2 font-medium"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset Simulation
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="The CPU"
            hierarchy={["Core Concepts", "Computer Architecture"]}
            explanation={explanation}
            visualization={visualization}
            onReset={reset}
            prevConcept={{ id: 'word-size', label: 'Word Size' }}
            nextConcept={{ id: 'ram', label: 'System RAM' }}
            experiments={[
                "Step through the code. Watch 'AX' change to 5, then 'BX' to 3.",
                "See the ADD instruction. Watch the ALU flash yellow as it calculates 5 + 3 = 8.",
                "Notice the Program Counter (PC) always points to the *next* instruction."
            ]}
        />
    );
}
