import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { Layers, Zap, Coffee, Timer } from 'lucide-react';
import HardwareThreadsVisualizer from './components/HardwareThreadsVisualizer';
import type { ConceptPageProps } from './types';

export default function HardwareThreads({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6">
            <ConceptHighlight title="The Lazy Chef Problem" color="red" icon={Coffee}>
                <p>
                    Imagine a brilliant chef (the CPU Core). This chef is incredibly fast—they can chop an onion in 1 nanosecond.
                </p>
                <p>
                    But here's the problem: Cooking isn't just chopping. Sometimes, the chef has to wait for water to boil (fetching data from Memory).
                </p>
                <p>
                    Fetching data from RAM is <InlineHighlight color="red">painfully slow</InlineHighlight> compared to the CPU speed.
                    To a CPU, waiting for RAM is like a chef waiting 10 minutes for water to boil.
                    During that time, the chef just... stands there. Doing nothing. <strong>0% utilization.</strong>
                </p>
            </ConceptHighlight>

            <h3 className="text-xl font-semibold text-white mt-8">The "Hyper-Threading" Solution</h3>
            <p className="text-slate-300 leading-relaxed">
                What if we gave the chef <strong>two stovetops</strong> (Threads) instead of one?
            </p>

            <div className="bg-white/5 p-6 rounded-xl border border-white/10 my-4">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg">
                        <Layers className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h4 className="text-lg font-medium text-white mb-2">Simultaneous Multi-Threading (SMT)</h4>
                        <p className="text-slate-300">
                            Intel calls it <InlineHighlight color="blue">Hyper-Threading</InlineHighlight>.
                            The idea is simple:
                            <br /><br />
                            While the chef is waiting for water to boil on Stovetop A (Thread 1), they turn around and start chopping vegetables for Stovetop B (Thread 2).
                        </p>
                    </div>
                </div>
            </div>

            <p className="text-slate-300 leading-relaxed">
                Crucially, we didn't clone the chef (Core). We still only have one chef.
                But by keeping two lists of tasks (Threads), the chef is <InlineHighlight color="green">never idle</InlineHighlight>.
                If one thread gets blocked waiting for memory, the CPU instantly switches to the other thread.
            </p>

            <ConceptHighlight title="The Illusion" color="amber" icon={Zap}>
                <p>
                    Your operating system sees 2 "Logical Processors" for every physical core.
                    <br />
                    It <em>looks</em> like you have double the cores.
                    <br /><br />
                    But remember: It's still just one physical execution unit.
                    If both threads need to do heavy math (chopping) at the same time, one still has to wait.
                    Hyper-threading only helps when there are <InlineHighlight color="amber">gaps</InlineHighlight> to fill.
                </p>
            </ConceptHighlight>

            <InteractiveBox title="Fill the Gaps" icon={Timer}>
                <p className="text-gray-300 mb-4">
                    Watch a simulated CPU core handling instructions.
                    Observe how "Memory" operations cause the pipeline to stall, and how Hyper-Threading fills those empty spaces to double utilization.
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>
        </div>
    );

    return (
        <ConceptContainer
            title="Hardware Threads"
            explanation={explanation}
            visualization={<HardwareThreadsVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            hierarchy={hierarchy}
            // Optional: deep dive or experiments could be added here
            experiments={[
                "Run Single Thread mode: Notice the empty gaps in the 'CPU Output' stream whenever Thread A has a gap.",
                "Enable Hyper-Threading: Watch how Thread B (Orange) instantly fills every gap left by Thread A.",
                "Adjust Density: Lower the density of Thread A and observe how Thread B picks up the slack to keep efficiency high."
            ]}
            {...props}
        />
    );
}
