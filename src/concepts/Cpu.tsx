import { useState } from 'react';
import type { ConceptPageProps } from './types';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { CpuVisualizer } from './components/CpuVisualizer';
import { Cpu as CpuIcon, Zap } from 'lucide-react';

export function Cpu({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-8">
            <section>
                <div className="flex items-center gap-2 mb-4 text-purple-400 font-bold uppercase tracking-widest text-xs">
                    <span className="p-1 rounded bg-purple-500/10"><CpuIcon className="w-4 h-4" /></span>
                    The Problem
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Static Code cannot "Run" Itself</h3>
                <p className="text-lg text-gray-300">
                    Imagine you have written a perfect recipe for a cake. You leave it on the kitchen counter.
                    Does the cake bake itself? No. The paper just sits there.
                    You need a <strong>Chef</strong>. Someone active who can read the recipe step-by-step,
                    crack the eggs, and stir the flour.
                </p>
                <p className="mt-4 text-gray-300">
                    In a computer, your code (the recipe) sits in Memory. It's just dead data.
                    The <strong>CPU</strong> (Central Processing Unit) is the Chef. It is the component that brings the code to life.
                </p>
            </section>

            <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    The Core Idea
                </h3>
                <p className="text-gray-300">
                    The CPU is the "Brain" that fetches instructions from memory one by one and executes them.
                    It follows a relentless cycle: <strong>Fetch, Decode, Execute</strong>.
                </p>
            </section>

            <section>
                <h3 className="text-2xl font-bold text-white mb-4">The "Loop" of Life</h3>
                <p className="text-gray-300 mb-6">
                    Even the most powerful supercomputer in the world does the same three simple things, billions of times a second:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl">
                        <div className="text-blue-400 font-bold mb-2">1. FETCH</div>
                        <p className="text-sm text-gray-400">"What's the next instruction?" The CPU reads the next line from memory.</p>
                    </div>
                    <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-xl">
                        <div className="text-purple-400 font-bold mb-2">2. DECODE</div>
                        <p className="text-sm text-gray-400">"What does this mean?" It figures out that <code className="text-white">ADD</code> means "Add two numbers".</p>
                    </div>
                    <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl">
                        <div className="text-green-400 font-bold mb-2">3. EXECUTE</div>
                        <p className="text-sm text-gray-400">"Do it!" It performs the math or moves the data.</p>
                    </div>
                </div>
            </section>

            <section className="py-8">
                <div className="flex flex-col items-center justify-center text-center space-y-4">
                    <h3 className="text-2xl font-bold text-white">See the Cycle in Action</h3>
                    <p className="text-gray-400 max-w-lg">
                        We've slowed down the CPU so you can watch every step.
                        Run a simple program to see how registers and the ALU work together.
                    </p>
                    <div className="w-full max-w-md">
                        <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
                    </div>
                </div>
            </section>

            <section>
                <h3 className="text-2xl font-bold text-white mb-4">Components of the Chef</h3>
                <p className="text-gray-300 mb-4">
                    Inside the CPU, there are a few key helpers:
                </p>
                <ul className="space-y-4">
                    <li className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                        <div className="font-bold text-white min-w-[120px]">Control Unit</div>
                        <div className="text-gray-400">The "Manager". It directs traffic, telling data where to go and when.</div>
                    </li>
                    <li className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                        <div className="font-bold text-white min-w-[120px]">ALU</div>
                        <div className="text-gray-400">The "Calculator". Arithmetic Logic Unit. It does the math (Add, Subtract) and logic checks.</div>
                    </li>
                    <li className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                        <div className="font-bold text-white min-w-[120px]">Registers</div>
                        <div className="text-gray-400">The "Pockets". Tiny, super-fast storage spots right inside the CPU for holding numbers while working on them.</div>
                    </li>
                </ul>
            </section>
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
