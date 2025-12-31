import React, { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { Palette, Wrench, AlertTriangle, Zap, Gamepad2 } from 'lucide-react';
import BitwiseVisualizer from './components/BitwiseVisualizer';

export function BitwiseOperations(props: any) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6">
            {/* 1. The Problem */}
            <ConceptHighlight title="The Problem: Surgical Precision" color="red" icon={AlertTriangle}>
                <p>
                    Imagine you're controlling a spaceship. It doesn't have one big "DO EVERYTHING" button. It has thousands of tiny switches: engines on/off, shields up/down, oxygen flow.
                </p>
                <p className="mt-4">
                    In a computer, we pack these "switches" into a single byte to save space. A single 8-bit byte can hold 8 different True/False flags.
                </p>
                <p className="mt-4">
                    But here's the hard part: <InlineHighlight color="red">How do you flip just the 3rd switch without touching the others?</InlineHighlight>
                </p>
                <p className="mt-4">
                    If you just write a number like <InlineHighlight color="purple">5</InlineHighlight> to that byte, you might accidentally turn off the engines while turning on the lights! You need a way to change only specific bits while leaving the rest safe.
                </p>
            </ConceptHighlight>

            {/* 2. The Analogy */}
            <ConceptHighlight title="The Analogy: Digital Stencils" color="purple" icon={Palette}>
                <p className="mb-4">
                    Think of bitwise operations like <strong>spray painting through a stencil</strong>. When you want to paint a specific shape, you cover the wall with a mask (cardboard with a hole).
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-300">
                    <li>
                        <strong className="text-blue-400">AND</strong> is like blocking everything <em>except</em> what matches the hole. "Keep these, ignore the rest."
                    </li>
                    <li>
                        <strong className="text-green-400">OR</strong> is like adding paint. "Make sure these spots are colored, regardless of what was there before."
                    </li>
                    <li>
                        <strong className="text-amber-400">XOR</strong> is the weird one—a magical toggle. "If it's painted, clear it. If it's clear, paint it."
                    </li>
                </ul>
            </ConceptHighlight>

            {/* 3. The Core Concept */}
            <ConceptHighlight title="The Toolkit" color="blue" icon={Wrench}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-black/20 rounded-xl border border-blue-500/20">
                        <div className="font-mono font-bold text-blue-400 mb-2">A & B (AND)</div>
                        <p className="text-sm text-gray-400">True ONLY if both are true. Used to <strong>extract</strong> bits.</p>
                    </div>
                    <div className="p-4 bg-black/20 rounded-xl border border-green-500/20">
                        <div className="font-mono font-bold text-green-400 mb-2">A | B (OR)</div>
                        <p className="text-sm text-gray-400">True if EITHER is true. Used to <strong>set</strong> bits.</p>
                    </div>
                    <div className="p-4 bg-black/20 rounded-xl border border-amber-500/20">
                        <div className="font-mono font-bold text-amber-400 mb-2">A ^ B (XOR)</div>
                        <p className="text-sm text-gray-400">True if different. Used to <strong>toggle</strong> bits.</p>
                    </div>
                    <div className="p-4 bg-black/20 rounded-xl border border-red-500/20">
                        <div className="font-mono font-bold text-red-400 mb-2">~A (NOT)</div>
                        <p className="text-sm text-gray-400">Flips every bit. 1 becomes 0.</p>
                    </div>
                </div>
            </ConceptHighlight>

            {/* 4. Interactive Trigger */}
            <InteractiveBox title="Try It Yourself" icon={Zap}>
                <p className="mb-4 text-gray-300">
                    We've built a logic laboratory for you. You can act as the CPU, combining binary rows with different operations.
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>

            {/* 5. Why It Matters */}
            <ConceptHighlight title="Why This Matters" color="green" icon={Gamepad2}>
                <p>
                    Every time you change a permission on a file (<code>chmod 755</code>), modify a pixel in Photoshop, or play a video game (where collision flags are packed into bytes), you are using bitwise operations. They are the fundamental tools for efficient data manipulation.
                </p>
            </ConceptHighlight>
        </div>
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
