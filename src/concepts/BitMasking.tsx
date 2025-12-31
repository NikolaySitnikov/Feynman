import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { AlertTriangle, Palette, Search, PenTool, Shuffle, Lightbulb, Zap, Info } from 'lucide-react';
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
            <ConceptHighlight title="The Problem: Surgical Precision" color="red" icon={AlertTriangle}>
                <p>
                    Imagine you have a single byte of data, like <InlineHighlight color="blue">10110110</InlineHighlight>.
                    Each one of those 8 bits controls something specific—maybe the 3rd bit turns on the lights, and the 7th bit locks the door.
                </p>
                <p className="mt-4">
                    Now, here’s the challenge: <InlineHighlight color="red">How do you turn only the lights off (change the 3rd bit to 0) without accidentally unlocking the door?</InlineHighlight>
                </p>
                <p className="mt-4">
                    You can't just replace the whole number with a new one, because you might not know what the other bits are doing correctly right now.
                    You need a way to perform <em>surgery</em> on just one bit while leaving the rest completely untouched.
                </p>
            </ConceptHighlight>

            {/* 2. The Analogy */}
            <ConceptHighlight title="The Analogy: Stencils and Spray Paint" color="purple" icon={Palette}>
                <p className="mb-4">
                    Think of <strong>Bit Masking</strong> like using a stencil (or masking tape) when you're painting.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-300">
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
            </ConceptHighlight>

            {/* 3. The Details */}
            <ConceptHighlight title="How It Works" color="blue" icon={Info}>
                <p className="mb-4">
                    We use a second byte called a <strong>"Mask"</strong> to target specific bits. The operation we choose determines what happens to those targeted bits.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-black/20 p-4 rounded-xl border border-blue-500/20">
                        <div className="flex items-center gap-2 mb-2 font-bold text-blue-300">
                            <Search className="w-4 h-4" />
                            <h3>Extracting (AND)</h3>
                        </div>
                        <p className="text-sm text-slate-400 mb-3">Keep only the bits you want.</p>
                        <code className="block text-xs font-mono bg-black/30 p-2 rounded text-slate-300">
                            1010 1010 (Data)<br />
                            0000 1111 (Mask)<br />
                            ---------<br />
                            0000 1010 (Result)
                        </code>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-green-500/20">
                        <div className="flex items-center gap-2 mb-2 font-bold text-green-300">
                            <PenTool className="w-4 h-4" />
                            <h3>Setting (OR)</h3>
                        </div>
                        <p className="text-sm text-slate-400 mb-3">Force specific bits to 1.</p>
                        <code className="block text-xs font-mono bg-black/30 p-2 rounded text-slate-300">
                            1010 1010 (Data)<br />
                            0000 1111 (Mask)<br />
                            ---------<br />
                            1010 1111 (Result)
                        </code>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-amber-500/20">
                        <div className="flex items-center gap-2 mb-2 font-bold text-amber-300">
                            <Shuffle className="w-4 h-4" />
                            <h3>Toggling (XOR)</h3>
                        </div>
                        <p className="text-sm text-slate-400 mb-3">Flip specific bits.</p>
                        <code className="block text-xs font-mono bg-black/30 p-2 rounded text-slate-300">
                            1010 1010 (Data)<br />
                            1111 0000 (Mask)<br />
                            ---------<br />
                            0101 1010 (Result)
                        </code>
                    </div>
                </div>
            </ConceptHighlight>

            {/* 4. Aha Moment */}
            <ConceptHighlight title="The 'Aha!' Moment" color="green" icon={Lightbulb}>
                <p className="text-lg font-medium italic text-green-200 mb-2">
                    "A mask isn't just math—it's a filter."
                </p>
                <p>
                    You aren't doing math on the number as a whole (like adding or subtracting).
                    You are placing a filter over the Bits to change <InlineHighlight color="green">only what the filter touches</InlineHighlight>.
                </p>
            </ConceptHighlight>

            {/* 5. Interactive Trigger */}
            <InteractiveBox title="Try It Yourself" icon={Zap}>
                <p className="text-slate-300 mb-4">
                    Enter the <strong>Bit Laboratory</strong>. Create your own masks to surgically extract, set, or toggle bits in a byte.
                    Can you figure out how to isolate just the upper 4 bits?
                </p>
                <InteractiveTrigger
                    onClick={() => setIsInteractiveOpen(true)}
                />
            </InteractiveBox>

            {/* 6. Context */}
            <ConceptHighlight title="Why This Matters" color="blue" icon={Info}>
                <p>
                    This is used everywhere: from defining colors (getting the Red out of an RGB value), to network subnets (subnet masks!),
                    to game programming (checking if a player has a specific flag like `HAS_KEY` or `IS_POISONED`).
                </p>
            </ConceptHighlight>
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
