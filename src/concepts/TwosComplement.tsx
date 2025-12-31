import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { TwosComplementVisualizer } from './components/TwosComplementVisualizer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { Calculator, AlertCircle } from 'lucide-react';

export function TwosComplement({ hierarchy, ...props }: any) {
    const [isOpen, setIsOpen] = useState(false);
    const [visualizerValue, setVisualizerValue] = useState(0);

    const explanation = (
        <>
            {/* The Problem */}
            <h2 className="text-2xl font-bold text-white mt-8 mb-4">But how do we go backwards?</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                So far, we've only counted <em>up</em>. 1, 2, 3... simple. But what if you owe someone money? What if "Level 2" is followed by a basement "Level -1"?
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Inventing a "negative sign" bit seems obvious, but it's actually a headache. You effectively get two zeros (+0 and -0), and doing math becomes a nightmare of special cases.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Engineers needed a way to do subtraction using the <em>exact same circuitry</em> as addition. They found the answer in an unlikely place: your car's mileage counter.
            </p>

            {/* The Analogy */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-blue-400" />
                    The Odometer Trick
                </h3>
                <p className="text-gray-300 mb-4">
                    Imagine an old mechanical odometer showing <code className="bg-black/30 px-1 py-0.5 rounded text-blue-200">0000</code>.
                </p>
                <div className="flex flex-col gap-4 pl-4 border-l-2 border-white/10 my-4">
                    <p className="text-gray-300">
                        <strong>Roll it forward:</strong> You get <code className="bg-black/30 px-1 py-0.5 rounded">0001</code>. Easy.
                    </p>
                    <p className="text-gray-300">
                        <strong>Roll it backward:</strong> It flips from all zeros to <code className="bg-black/30 px-1 py-0.5 rounded text-red-300">9999</code>.
                    </p>
                </div>
                <p className="text-gray-300">
                    In this system, <strong className="text-white">9999 behaves exactly like -1</strong>. If you take 9999 (which is -1) and add 1, you roll over to 0000. The math works perfectly without negative signs!
                </p>
            </div>

            {/* Interaction Call to Action */}
            <h3 className="text-xl font-bold text-white mt-12 mb-4">See the Binary Odometer</h3>
            <p className="text-gray-300 mb-6">
                Two's Complement is just "Odometer Math" in binary. We count backwards from 0000 (0) to 1111 (-1), 1110 (-2), and so on.
            </p>

            <div className="my-8">
                <InteractiveTrigger
                    onClick={() => setIsOpen(true)}
                />
            </div>

            {/* The Aha Moment */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4">The Secret: Negative Weight</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                There is one clever mathematical trick that makes this work. In standard binary, the leftmost bit is just a really big number (like 128).
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                In Two's Complement, the leftmost bit has <strong className="text-red-400">negative weight</strong>. It's worth <strong className="text-red-400">-128</strong> instead of +128.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">Unsigned (Standard)</div>
                    <div className="font-mono text-sm">
                        <span className="text-blue-400">1</span>0000000 = <span className="text-white">128</span>
                    </div>
                </div>
                <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">Two's Complement</div>
                    <div className="font-mono text-sm">
                        <span className="text-red-400">1</span>0000000 = <span className="text-white">-128</span>
                    </div>
                </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-4">
                <AlertCircle className="w-6 h-6 text-blue-400 flex-shrink-0" />
                <div className="text-sm text-blue-200">
                    <strong className="block text-blue-100 mb-1">Why is this genius?</strong>
                    Because the CPU doesn't need to know the difference! It just adds bits together. If the result overflows (like the odometer), it just works. Subtraction is free!
                </div>
            </div>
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
