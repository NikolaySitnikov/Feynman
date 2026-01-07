import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import CacheLineVisualizer from './components/CacheLineVisualizer';
import { RefreshCw, Timer, Layers, ShoppingCart } from 'lucide-react';

import type { ConceptPageProps } from './types';

export default function CacheLine({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
            {/* The Problem */}
            <ConceptHighlight title="The Commute Problem" color="red" icon={Timer}>
                <p>
                    Imagine you're building a house. Every time you need a nail, you drive 30 minutes to the hardware store, buy <InlineHighlight color="red">one single nail</InlineHighlight>, and drive 30 minutes back.
                </p>
                <p className="mt-2">
                    Sound ridiculous? This is exactly what happens if a CPU fetches data from RAM one byte at a time. RAM is <em>slow</em> (relative to the CPU). If we took a trip for every single byte, our computers would be agonizingly slow.
                </p>
            </ConceptHighlight>

            {/* The Solution */}
            <div>
                <h3 className="text-xl font-semibold text-white mb-3">The "Bulk Buy" Solution</h3>
                <p>
                    Smart builders don't buy one nail. They buy a whole <strong>box</strong> of nails. Even if they only need one right now, they know they'll probably need the others soon.
                </p>
                <p className="mt-2">
                    Computers do the same thing. When the CPU asks for a single byte of memory, the Memory Controller says, "While I'm all the way out here in RAM, I might as well grab the neighbors too."
                </p>
                <p className="mt-2">
                    It fetches a chunk of continuous memory called a <InlineHighlight color="green">Cache Line</InlineHighlight> (usually 64 bytes in modern CPUs) and moves it all to the fast cache.
                </p>
            </div>

            {/* Interactive Trigger */}
            <InteractiveBox title="Experience the Speed Up" icon={ShoppingCart}>
                <p className="text-gray-300 mb-4">
                    In this simulation, RAM is on the left and your fast L1 Cache is on the right.
                    <br />
                    Try to request data byte-by-byte and see what happens when you hit a neighbor.
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>

            {/* The Aha Moment */}
            <ConceptHighlight title="Spatial Locality" color="blue" icon={Layers}>
                <p>
                    This works because of a principle called <InlineHighlight color="blue">Spatial Locality</InlineHighlight>.
                </p>
                <p className="mt-2">
                    Code rarely jumps around randomly. If your program reads an item in an array (index 0), it's overwhelmingly likely to read the next item (index 1) very soon.
                </p>
                <p className="mt-2">
                    By fetching a whole line at once, the first access is slow (MISS), but the next 63 accesses are instantaneous (HITS).
                </p>
            </ConceptHighlight>

            {/* Real World Connection */}
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                    <RefreshCw className="text-purple-400" size={20} />
                    False Sharing (The Dark Side)
                </h3>
                <p className="text-sm text-gray-400">
                    This efficiency has a quirk. Sometimes two CPU cores allow different variables that just <em>happen</em> to sit next to each other in memory. Because they share a Cache Line, the cores fight over the line, constantly stealing it back and forth. This performance killer is called "False Sharing."
                </p>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Cache Line"
            explanation={explanation}
            visualization={<CacheLineVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            hierarchy={hierarchy}
            {...props}
        />
    );
}
