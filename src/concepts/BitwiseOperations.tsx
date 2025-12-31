import React, { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import BitwiseVisualizer from './components/BitwiseVisualizer';

export function BitwiseOperations(props: any) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <>
            {/* 1. The Problem */}
            <div className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-mono">01</span>
                    The Problem
                </h2>
                <p>
                    Imagine you're controlling a spaceship. It doesn't have one big "DO EVERYTHING" button. It has thousands of tiny switches: engines on/off, shields up/down, oxygen flow, gravity adjusters.
                </p>
                <p className="mt-4">
                    In a computer, we often pack these "switches" into a single chunk of memory to save space. A single 8-bit byte can hold 8 different True/False flags.
                </p>
                <p className="mt-4 font-bold text-white">
                    But here's the hard part: How do you flip <em>just the 3rd switch</em> without touching the others?
                </p>
                <p className="mt-4">
                    If you just write a number like <code className="text-purple-300">5</code> (binary 00000101) to that byte, you might accidentally turn off the engines while turning on the lights! You need a way to perform <strong>surgical precision</strong> on bits—changing only the ones you want while leaving the rest perfectly safe.
                </p>
            </div>

            {/* 2. The Analogy */}
            <div className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-lg">🎨</span>
                    The Solution: Digital Stencils
                </h2>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 mb-6">
                    <h3 className="text-lg font-bold text-purple-300 mb-2">Think of spray painting using a Stencil.</h3>
                    <p>
                        When you want to paint a specific shape on a wall, you don't try to freehand it perfectly. You cover the wall with a <strong>mask</strong> (a piece of cardboard with a hole in it).
                    </p>
                    <ul className="list-disc pl-5 space-y-2 mt-4 text-gray-300">
                        <li>
                            <strong className="text-white">AND Operations</strong> are like using a stencil to <em>block everything except</em> what matches. "Keep these bits, ignore the rest."
                        </li>
                        <li>
                            <strong className="text-white">OR Operations</strong> are like adding paint. "Make sure these spots are colored, regardless of what was there before."
                        </li>
                        <li>
                            <strong className="text-white">XOR (Exclusive OR)</strong> is the weird one—it's like a magical toggle switch. "If it's painted, clear it. If it's clear, paint it."
                        </li>
                    </ul>
                </div>
            </div>

            {/* 3. The Core Concept */}
            <div className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-4">The Toolkit</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10">
                        <div className="font-mono font-bold text-blue-400 mb-2">A & B (AND)</div>
                        <p className="text-sm">True ONLY if both are true. Used to <strong>extract</strong> or check specific bits.</p>
                    </div>
                    <div className="p-4 bg-green-500/5 rounded-xl border border-green-500/10">
                        <div className="font-mono font-bold text-green-400 mb-2">A | B (OR)</div>
                        <p className="text-sm">True if EITHER is true. Used to <strong>set</strong> or turn on specific bits.</p>
                    </div>
                    <div className="p-4 bg-amber-500/5 rounded-xl border border-amber-500/10">
                        <div className="font-mono font-bold text-amber-400 mb-2">A ^ B (XOR)</div>
                        <p className="text-sm">True if acts are different. Used to <strong>toggle</strong> bits.</p>
                    </div>
                    <div className="p-4 bg-red-500/5 rounded-xl border border-red-500/10">
                        <div className="font-mono font-bold text-red-400 mb-2">~A (NOT)</div>
                        <p className="text-sm">Flips every single bit. 1 becomes 0, 0 becomes 1.</p>
                    </div>
                </div>
            </div>

            {/* 4. Interactive Trigger */}
            <div className="my-12">
                <h3 className="text-xl font-bold text-white mb-4">Try It Yourself</h3>
                <p className="mb-6">
                    We've built a logic laboratory for you. You can act as the CPU, combining binary rows with different operations.
                    Try to predict the result before you click the operation button!
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </div>

            {/* 5. Why It Matters */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-4">Why This Matters</h2>
                <p>
                    Every time you change a permission on a file (<code>chmod 755</code>), modify a pixel in Photoshop (combining RGB channels), or play a video game (where collision flags are packed into bytes), you are using bitwise operations. They are the fundamental tools for manipulating the smallest units of data efficiently.
                </p>
            </div>
        </>
    );

    return (
        <ConceptContainer
            {...props}
            title="Bitwise Operations"
            explanation={explanation}
            visualization={<BitwiseVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            // onReset removal: ConceptContainer handles unmounting. 
            // We don't need to manually reset logic if local state is all inside Visualizer.
            // AND we definitely don't need manual key management.
            experiments={[
                "Use AND to isolate the rightmost 4 bits (The Lower Nibble).",
                "Use OR to force the highest bit (the 128 place) to turn ON.",
                "Use XOR with the same number twice. What happens? (Hint: It's how simple encryption works!)"
            ]}
            hierarchy={props.hierarchy || ["Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={props.prerequisites} // passed from loader
            onBack={props.onBack}
            onNavigate={props.onNavigate}
        />
    );
}

// Default export for Lazy Loading
export default BitwiseOperations;
