import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { BitMaskingVisualizer, type BitwiseOperation } from './components/BitMaskingVisualizer';

export default function BitMasking({ hierarchy, ...props }: any) {
    // 1. Interactive State (Lifted to Page)
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    // 2. Visualization State (Persisted across modal close/reopen)
    const [input, setInput] = useState(0xAA); // 1010 1010
    const [mask, setMask] = useState(0x0F); // 0000 1111
    const [operation, setOperation] = useState<BitwiseOperation>('AND');

    const explanation = (
        <div className="space-y-6">

            {/* 1. The Problem */}
            <section>
                <h2 className="text-xl font-bold text-white mb-3">The Problem: Surgical Precision</h2>
                <p className="text-slate-300 leading-relaxed">
                    Imagine you have a single byte of data, like <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300 font-mono">10110110</code>.
                    Each one of those 8 bits controls something specific—maybe the 3rd bit turns on the lights, and the 7th bit locks the door.
                </p>
                <p className="text-slate-300 leading-relaxed mt-4">
                    Now, here’s the challenge: <strong>How do you turn <em>only</em> the lights off (change the 3rd bit to 0) without accidentally unlocking the door (changing the 7th bit)?</strong>
                </p>
                <p className="text-slate-300 leading-relaxed mt-4">
                    You can't just replace the whole number with a new one, because you might not know what the other bits are doing correctly right now.
                    You need a way to perform <em>surgery</em> on just one bit while leaving the rest completely untouched.
                </p>
            </section>

            {/* 2. The Analogy */}
            <section>
                <h2 className="text-xl font-bold text-white mb-3">The Analogy: Stencils and Spray Paint</h2>
                <p className="text-slate-300 leading-relaxed">
                    Think of <strong>Bit Masking</strong> like using a stencil (or masking tape) when you're painting.
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4 text-slate-300">
                    <li>
                        <strong className="text-blue-400">The Mask (AND):</strong>
                        It works like a cutout. When you put a stencil over a paper and spray paint, the paint only goes through the holes.
                        In binary, <code className="font-mono text-xs">1</code> represents the "hole" (keep this), and <code className="font-mono text-xs">0</code> represents the solid tape (block/clear this).
                    </li>
                    <li>
                        <strong className="text-green-400">The Stamp (OR):</strong>
                        Imagine a stamp that always adds ink. If you want to force a bit to be <code className="font-mono text-xs">1</code> (turn it ON), you stamp it.
                        It doesn't matter what was there before; now it's covered in ink.
                    </li>
                </ul>
            </section>

            {/* 3. The Details */}
            <section>
                <h2 className="text-xl font-bold text-white mb-3">How It Works</h2>
                <p className="text-slate-300 leading-relaxed">
                    We use a second byte called a <strong>"Mask"</strong> to target specific bits. The operation we choose determines what happens to those targeted bits.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <h3 className="font-bold text-blue-300 mb-2">Extracting (AND)</h3>
                        <p className="text-sm text-slate-400 mb-3">Keep only the bits you want.</p>
                        <code className="block text-xs font-mono bg-black/30 p-2 rounded text-slate-300">
                            1010 1010 (Data)<br />
                            0000 1111 (Mask)<br />
                            ---------<br />
                            0000 1010 (Result)
                        </code>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <h3 className="font-bold text-green-300 mb-2">Setting (OR)</h3>
                        <p className="text-sm text-slate-400 mb-3">Force specific bits to 1.</p>
                        <code className="block text-xs font-mono bg-black/30 p-2 rounded text-slate-300">
                            1010 1010 (Data)<br />
                            0000 1111 (Mask)<br />
                            ---------<br />
                            1010 1111 (Result)
                        </code>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                        <h3 className="font-bold text-purple-300 mb-2">Toggling (XOR)</h3>
                        <p className="text-sm text-slate-400 mb-3">Flip specific bits.</p>
                        <code className="block text-xs font-mono bg-black/30 p-2 rounded text-slate-300">
                            1010 1010 (Data)<br />
                            1111 0000 (Mask)<br />
                            ---------<br />
                            0101 1010 (Result)
                        </code>
                    </div>
                </div>
            </section>

            {/* 4. Aha Moment */}
            <section>
                <h2 className="text-xl font-bold text-white mb-3">The "Aha!" Moment</h2>
                <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 rounded-r-xl">
                    <p className="text-blue-100 font-medium italic">
                        "A mask isn't just math—it's a filter."
                    </p>
                    <p className="text-slate-300 mt-2 text-sm">
                        You aren't doing math on the number as a whole (like adding or subtracting).
                        You are placing a filter over the Bits to change <strong>only what the filter touches</strong>.
                    </p>
                </div>
            </section>

            {/* 5. Interactive Trigger */}
            <section className="py-8">
                <h2 className="text-xl font-bold text-white mb-4">Try It Yourself</h2>
                <p className="text-slate-300 mb-6">
                    Enter the <strong>Bit Laboratory</strong>. Create your own masks to surgically extract, set, or toggle bits in a byte.
                    Can you figure out how to isolate just the upper 4 bits?
                </p>

                <InteractiveTrigger
                    // Standard interactive trigger
                    onClick={() => setIsInteractiveOpen(true)}
                />
            </section>

            {/* 6. Context */}
            <section className="border-t border-white/10 pt-8 mt-8">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Why This Matters</h3>
                <p className="text-sm text-slate-400">
                    This is used everywhere: from defining colors (getting the Red out of an RGB value), to network subnets (subnet masks!),
                    to game programming (checking if a player has a specific flag like `HAS_KEY` or `IS_POISONED`).
                </p>
            </section>
        </div>
    );

    return (
        <ConceptContainer
            title="Bit Masking"
            hierarchy={hierarchy}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            visualization={
                <BitMaskingVisualizer
                    input={input}
                    setInput={setInput}
                    mask={mask}
                    setMask={setMask}
                    operation={operation}
                    setOperation={setOperation}
                />
            }
            explanation={explanation}
            {...props}
        />
    );
}
