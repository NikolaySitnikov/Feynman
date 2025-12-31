import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { AlertTriangle, Zap, ChefHat, Thermometer } from 'lucide-react';
import CPUCoresVisualizer from './components/CPUCoresVisualizer';
import type { ConceptPageProps } from './types';

export default function CPUCores({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6">
            <ConceptHighlight title="The Heat Problem" color="red" icon={Thermometer}>
                <p>
                    For decades, computer engineers had a simple strategy: make the CPU brain faster.
                    They shrank the transistors and cranked up the clock speed. From 1 MHz to 1 GHz to 4 GHz.
                    <br /><br />
                    But then they hit a wall. Literally. The <InlineHighlight color="red">Laws of Physics</InlineHighlight>.
                    <br /><br />
                    Making a single brain think faster requires exponential power, which creates exponential heat.
                    If we kept going, your laptop would literally melt. We couldn't make the brain faster anymore.
                </p>
            </ConceptHighlight>

            <h3 className="text-xl font-semibold text-white mt-8">The "Kitchen Brigade" Solution</h3>
            <p className="text-slate-300 leading-relaxed">
                Imagine a restaurant kitchen with a single Star Chef. This chef is a genius. They chop vegetables at the speed of light.
                But eventually, even they hit a limit. You can't chop faster than physics allows without your arm falling off.
            </p>

            <div className="bg-white/5 p-6 rounded-xl border border-white/10 my-4">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg">
                        <ChefHat className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h4 className="text-lg font-medium text-white mb-2">The Multi-Core Idea</h4>
                        <p className="text-slate-300">
                            If one Chef can't go faster, hire <InlineHighlight color="blue">MORE Chefs</InlineHighlight>.
                            <br /><br />
                            Instead of one super-brain running at 10 GHz (and melting), we use two brains running at 3 GHz, or four, or eight.
                            Crucially, they share the same kitchen (memory) and pantry (cache).
                        </p>
                    </div>
                </div>
            </div>

            <p className="text-slate-300 leading-relaxed">
                This effectively side-stepped the heat problem. We could keep increasing performance without increasing clock speed, simply by adding more "workers" to the chip.
            </p>

            <ConceptHighlight title="The Catch: Parallelism" color="amber" icon={AlertTriangle}>
                <p>
                    Here is the tricky part. Having 4 chefs is useless if they are all trying to stir the <em>same</em> small pot of soup.
                    <br /><br />
                    To use multiple cores, tasks must be <InlineHighlight color="amber">Parallelizable</InlineHighlight>.
                    You need to be able to split the work into independent chunks.
                    <br />
                    - <strong>Cooking 4 separate meals?</strong> Great! 4x speedup.
                    <br />
                    - <strong>Baking one cake?</strong> You can't use 4 ovens to bake it 4 times faster.
                </p>
            </ConceptHighlight>

            <InteractiveBox title="Experience the Speedup" icon={Zap}>
                <p className="text-gray-300 mb-4">
                    See what happens when you switch from a single core to a quad-core processor.
                    Watch how the task queue drains (or doesn't!) based on your setup.
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>
        </div>
    );

    return (
        <ConceptContainer
            title="CPU Cores"
            explanation={explanation}
            visualization={<CPUCoresVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            hierarchy={hierarchy}
            {...props}
        />
    );
}
