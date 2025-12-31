import { useState } from 'react';
import type { ConceptPageProps } from './types';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { Zap, Play, Activity, Music } from 'lucide-react';
import ClockSpeedVisualizer from './components/ClockSpeedVisualizer';

export function ClockSpeed({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6">
            {/* 1. The Problem */}
            <ConceptHighlight title="The Problem: Preventing Chaos" color="red" icon={Activity}>
                <p>
                    A computer processor is made of billions of tiny components working together.
                    Imagine a massive orchestra with billions of musicians. If everyone played whenever they felt like it, you wouldn't get a symphony—you'd get <strong>noise</strong>.
                </p>
                <p className="mt-4">
                    Without a way to coordinate, data moving from A to B would crash into other data.
                    Switches wouldn't close in time. Calculation results would be lost.
                    We need a master conductor—something to keep <em>everyone</em> perfectly in sync.
                </p>
            </ConceptHighlight>

            {/* 2. The Analogy */}
            <ConceptHighlight title="The Metronome of the Machine" color="blue" icon={Music}>
                <p className="mb-4">
                    Think of the CPU like a giant <strong>Roman Galley ship</strong> filled with rowers (the circuits doing work).
                    At the front stands a <strong>Drummer</strong> (the System Clock).
                </p>
                <p>
                    <InlineHighlight color="blue">BOOM.</InlineHighlight> Everyone strokes forward (Fetch).<br />
                    <InlineHighlight color="blue">BOOM.</InlineHighlight> Everyone pulls back (Execute).
                </p>
                <p className="mt-4">
                    The speed of the drummer determines how fast the ship moves.
                    This speed is measured in <strong>Hertz (Hz)</strong>. One Hz is one beat per second.
                    Modern CPUs beat at <em>Billions</em> of times per second (Checkout 4GHz!).
                </p>
            </ConceptHighlight>

            {/* 3. The Aha Moment - Overclocking */}
            <ConceptHighlight title="Why not just beat faster?" color="amber" icon={Zap}>
                <p>
                    You might ask: "Why don't we just make the drummer hit the drum a trillion times a second?"
                </p>
                <p className="mt-4">
                    Because the rowers (circuits) need physical time to finish their stroke!
                    Electricity takes time to travel. Gates take time to switch.
                </p>
                <p className="mt-4">
                    If the drummer beats too fast, the rowers can't keep up. They get out of sync, oars clash, and the ship stops.
                    In a computer, this is a <InlineHighlight color="red">System Crash</InlineHighlight> (or Blue Screen of Death).
                    Pushing the clock past its rated limit is called <strong>Overclocking</strong>.
                </p>
            </ConceptHighlight>

            {/* 4. Interactive Trigger */}
            <InteractiveBox title="Take Command of the Drum" icon={Play}>
                <p className="text-gray-300 mb-4">
                    You are the drummer. Control the clock speed of your processor.
                    See how much work gets done, but be careful—if you go too fast, you'll destabilize the system!
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>
        </div>
    );

    return (
        <ConceptContainer
            title="Clock Speed"
            hierarchy={hierarchy}
            explanation={explanation}
            visualization={<ClockSpeedVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            {...props}
            experiments={[
                "Start slow (1 Hz). Watch the workers move in perfect sync.",
                "Gradually increase speed. Notice how 'Instructions Completed' goes up.",
                "PUSH IT! Go into the Red Zone (Overclocking).",
                "Observe what happens to Stability and Accuracy when you go too fast."
            ]}
        />
    );
}

export default ClockSpeed;
