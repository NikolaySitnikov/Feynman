import { useState } from 'react';
import type { ConceptPageProps } from './types';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { Cpu as CpuIcon, Zap, Play, CircuitBoard, Calculator } from 'lucide-react';
import { CpuVisualizer } from './components/CpuVisualizer';

export function Cpu({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6">
            {/* 1. The Problem */}
            <ConceptHighlight title="The Problem: Static Code Can't 'Run' Itself" color="red" icon={CpuIcon}>
                <p>
                    Imagine you have written a perfect recipe for a cake. You leave it on the kitchen counter.
                    Does the cake bake itself? No. The paper just sits there.
                    You need a <strong>Chef</strong>. Someone active who can read the recipe step-by-step,
                    crack the eggs, and stir the flour.
                </p>
                <p className="mt-4">
                    In a computer, your code (the recipe) sits in Memory. It's just dead data.
                    The <InlineHighlight color="blue">CPU (Central Processing Unit)</InlineHighlight> is the Chef. It is the component that brings the code to life.
                </p>
            </ConceptHighlight>

            {/* 2. The Core Idea */}
            <ConceptHighlight title="The 'Brain' Cycle" color="purple" icon={Zap}>
                <p className="mb-4">
                    The CPU follows a relentless cycle, billions of times a second: <strong>Fetch, Decode, Execute</strong>.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-black/20 p-4 rounded-xl border border-blue-500/20">
                        <div className="text-blue-400 font-bold mb-2">1. FETCH</div>
                        <p className="text-sm text-gray-400">"What's the next instruction?" The CPU reads the next line from memory.</p>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-purple-500/20">
                        <div className="text-purple-400 font-bold mb-2">2. DECODE</div>
                        <p className="text-sm text-gray-400">"What does this mean?" It figures out that <code className="text-white">ADD</code> means "Add two numbers".</p>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-green-500/20">
                        <div className="text-green-400 font-bold mb-2">3. EXECUTE</div>
                        <p className="text-sm text-gray-400">"Do it!" It performs the math or moves the data.</p>
                    </div>
                </div>
            </ConceptHighlight>

            {/* 3. Components */}
            <ConceptHighlight title="Components of the Chef" color="blue" icon={CircuitBoard}>
                <p className="mb-4">Inside the CPU, there are a few key helpers:</p>
                <ul className="space-y-4">
                    <li className="flex gap-4 p-4 bg-black/20 rounded-xl border border-white/5">
                        <div className="bg-blue-500/10 p-2 rounded h-fit"><CircuitBoard className="w-5 h-5 text-blue-400" /></div>
                        <div>
                            <div className="font-bold text-blue-300">Control Unit</div>
                            <div className="text-sm text-gray-400 mt-1">The "Manager". It directs traffic, telling data where to go and when.</div>
                        </div>
                    </li>
                    <li className="flex gap-4 p-4 bg-black/20 rounded-xl border border-white/5">
                        <div className="bg-green-500/10 p-2 rounded h-fit"><Calculator className="w-5 h-5 text-green-400" /></div>
                        <div>
                            <div className="font-bold text-green-300">ALU (Arithmetic Logic Unit)</div>
                            <div className="text-sm text-gray-400 mt-1">The "Calculator". It does the actual math (Add, Subtract) and logic checks.</div>
                        </div>
                    </li>
                    <li className="flex gap-4 p-4 bg-black/20 rounded-xl border border-white/5">
                        <div className="bg-purple-500/10 p-2 rounded h-fit"><Zap className="w-5 h-5 text-purple-400" /></div>
                        <div>
                            <div className="font-bold text-purple-300">Registers</div>
                            <div className="text-sm text-gray-400 mt-1">The "Pockets". Tiny, super-fast storage spots right inside the CPU for holding numbers while working on them.</div>
                        </div>
                    </li>
                </ul>
            </ConceptHighlight>

            {/* 4. Interactive Trigger */}
            <InteractiveBox title="See the Cycle in Action" icon={Play}>
                <p className="text-gray-300 mb-4">
                    We've slowed down the CPU so you can watch every step.
                    Run a simple program to see how registers and the ALU work together.
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>
        </div>
    );

    return (
        <ConceptContainer
            title="CPU"
            hierarchy={hierarchy}
            explanation={explanation}
            visualization={<CpuVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            {...props}
            experiments={[
                "Run the program step-by-step.",
                "Observe the Control Unit decoding the instruction.",
                "Watch the ALU light up only during math operations (ADD/SUB).",
                "See how the PC (Program Counter) automatically increments."
            ]}
        />
    );
}
