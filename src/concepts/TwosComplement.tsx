import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { TwosComplementVisualizer } from './components/TwosComplementVisualizer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { Calculator, AlertCircle } from 'lucide-react';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';

export function TwosComplement({ hierarchy, ...props }: any) {
    const [isOpen, setIsOpen] = useState(false);
    const [visualizerValue, setVisualizerValue] = useState(0);

    const explanation = (
        <>
            {/* The Problem */}
            <ConceptHighlight title="But how do we go backwards?" color="red" icon={AlertCircle}>
                <p>
                    So far, we've only counted <em>up</em>. 1, 2, 3... simple. But what if you owe someone money? What if "Level 2" is followed by a basement "Level -1"?
                </p>
                <p className="mt-4">
                    Inventing a "negative sign" bit seems obvious, but it's actually a headache. You effectively get two zeros (+0 and -0), and doing math becomes a nightmare of special cases.
                </p>
                <p className="mt-4">
                    Engineers needed a way to do subtraction using the <em>exact same circuitry</em> as addition. They found the answer in an unlikely place: your car's mileage counter.
                </p>
            </ConceptHighlight>

            <div className="my-8"></div>

            {/* The Analogy */}
            <ConceptHighlight title="The Odometer Trick" color="blue" icon={Calculator}>
                <p className="mb-4">
                    Imagine an old mechanical odometer showing <code className="bg-black/30 px-1 py-0.5 rounded text-blue-200">0000</code>.
                </p>
                <div className="flex flex-col gap-4 pl-4 border-l-2 border-blue-500/30 my-4">
                    <p>
                        <strong>Roll it forward:</strong> You get <code className="bg-black/30 px-1 py-0.5 rounded">0001</code>. Easy.
                    </p>
                    <p>
                        <strong>Roll it backward:</strong> It flips from all zeros to <code className="bg-black/30 px-1 py-0.5 rounded text-amber-300">9999</code>.
                    </p>
                </div>
                <p>
                    In this system, <strong className="text-white">9999 behaves exactly like -1</strong>. If you take 9999 (which is -1) and add 1, you roll over to 0000. The math works perfectly without negative signs!
                </p>
            </ConceptHighlight>

            <div className="my-8"></div>

            {/* Interaction Call to Action */}
            <InteractiveBox title="See the Binary Odometer" icon={Calculator}>
                <p className="text-gray-300 mb-6">
                    Two's Complement is just "Odometer Math" in binary. We count backwards from 0000 (0) to 1111 (-1), 1110 (-2), and so on.
                </p>
                <InteractiveTrigger
                    onClick={() => setIsOpen(true)}
                />
            </InteractiveBox>

            <div className="my-8"></div>

            {/* The Aha Moment */}
            <ConceptHighlight title="The Secret: Negative Weight" color="purple" icon={AlertCircle}>
                <p>
                    There is one clever mathematical trick that makes this work. In standard binary, the leftmost bit is just a really big number (like 128).
                </p>
                <p className="mt-4">
                    In Two's Complement, the leftmost bit has <InlineHighlight color="red">negative weight</InlineHighlight>. It's worth <InlineHighlight color="red">-128</InlineHighlight> instead of +128.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                    <div className="bg-black/20 p-4 rounded-lg border border-purple-500/20">
                        <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">Unsigned (Standard)</div>
                        <div className="font-mono text-sm text-gray-300">
                            <span className="text-blue-400">1</span>0000000 = <span className="text-white">128</span>
                        </div>
                    </div>
                    <div className="bg-black/20 p-4 rounded-lg border border-purple-500/20">
                        <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">Two's Complement</div>
                        <div className="font-mono text-sm text-gray-300">
                            <span className="text-red-400">1</span>0000000 = <span className="text-white">-128</span>
                        </div>
                    </div>
                </div>
            </ConceptHighlight>

            <div className="my-8"></div>

            <ConceptHighlight title="Why is this genius?" color="green" icon={AlertCircle}>
                <p>
                    Because the CPU doesn't need to know the difference! It just adds bits together. If the result overflows (like the odometer), it just works. <InlineHighlight color="green">Subtraction is free!</InlineHighlight>
                </p>
            </ConceptHighlight>
        </>
    );

    return (
        <ConceptContainer
            title="Two's Complement"
            hierarchy={hierarchy}
            explanation={explanation}
            visualization={
                <TwosComplementVisualizer
                    value={visualizerValue}
                    setValue={setVisualizerValue}
                />
            }
            // ConceptContainer Interaction Props
            isInteractiveOpen={isOpen}
            onInteractiveOpen={setIsOpen}
            onReset={() => setVisualizerValue(0)}

            // Experiments in the fullscreen view
            experiments={[
                "Start at 0 (0000). Go back one step. Notice how it wraps to 1111 (-1).",
                "Start at 7 (0111). Add 1. Notice how it flips to negative (-8) because we entered the 'Sign Bit' territory.",
                "Try to find -1. It's all ones!"
            ]}
            {...props}
        />
    );
}
