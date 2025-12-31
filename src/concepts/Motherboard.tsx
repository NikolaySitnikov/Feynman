import { ConceptContainer } from '../components/common/ConceptContainer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { AlertTriangle, Zap, Network, Activity } from 'lucide-react';
import { useState } from 'react';
import type { ConceptPageProps } from './types';
import MotherboardVisualizer from './components/MotherboardVisualizer';

export default function Motherboard({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6">
            <ConceptHighlight title="The Problem: A Genius in a Void" color="red" icon={AlertTriangle}>
                <p>
                    Imagine you have the world's smartest mathematician (CPU), a library with every book ever written (Storage), and a painter who can draw photorealistic images in milliseconds (GPU).
                </p>
                <p className="mt-2">
                    If you put them all in a dark room with <InlineHighlight color="red">no way to talk to each other</InlineHighlight> and <InlineHighlight color="red">no food to eat</InlineHighlight>, they achieve absolutely nothing. They are just useless silicon bricks.
                </p>
            </ConceptHighlight>

            <p>
                You need a way to connect these geniuses, feed them power, and coordinate their work. You need a system that says <em>"CPU, here is data from RAM. GPU, paint this picture now. Storage, save this file."</em>
            </p>

            <ConceptHighlight title="The Solution: The Nervous System" color="blue" icon={Network}>
                <p>
                    The <InlineHighlight color="blue">Motherboard</InlineHighlight> (or Mainboard) is the nervous system and skeleton of the computer.
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-2 text-gray-300">
                    <li>It <strong>physically holds</strong> everything together (Skeleton).</li>
                    <li>It <strong>delivers power</strong> to every component (Circulatory System).</li>
                    <li>It <strong>routes signals</strong> between components at lightning speed (Nervous System).</li>
                </ul>
            </ConceptHighlight>

            <h3 className="text-xl font-semibold text-white mt-8">How It Works: The Grand Central Station</h3>
            <p>
                At its heart, a motherboard is a giant circuit board printed with thousands of copper wires called <InlineHighlight color="amber">traces</InlineHighlight>. Think of these as superhighways.
            </p>
            <p>
                When you click "Open", the mouse sends a signal to the motherboard, which routes it to the CPU. The CPU asks the Storage for the file, which sends data back through the motherboard to RAM. The CPU processes it and sends instructions via the motherboard to the GPU to display it.
            </p>

            <div className="bg-slate-900/50 rounded-lg p-6 border-l-4 border-purple-500 my-6">
                <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-400" />
                    The Chipset: The Traffic Cop
                </h4>
                <p className="text-gray-300">
                    The CPU is too fast to talk directly to slow things like your mouse or keyboard. So the motherboard has a specialized brain called the <InlineHighlight color="purple">Chipset</InlineHighlight>. It handles all the "slow" traffic and bundles it up to send to the CPU, letting the CPU focus on the heavy lifting.
                </p>
            </div>

            <InteractiveBox title="Explore the Architecture" icon={Zap}>
                <p className="text-gray-300 mb-4">
                    The motherboard is a complex city of slots, ports, and chips. Open the interactive explorer to see how power and data flow through this hidden landscape.
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>

            <ConceptHighlight title="The Aha! Moment" color="green" icon={Zap}>
                <p>
                    The motherboard isn't just a generic holder. The <strong>speed of the copper traces</strong> and the <strong>quality of the power delivery</strong> determine how fast your CPU can actually go. Even the fastest CPU is limited by the road you build for it.
                </p>
            </ConceptHighlight>
        </div>
    );

    return (
        <ConceptContainer
            title="Motherboard"
            explanation={explanation}
            visualization={<MotherboardVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            hierarchy={hierarchy}
            {...props}
        />
    );
}
