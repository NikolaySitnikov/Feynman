import React, { useState } from 'react';
import { ChefHat, Rocket, Lightbulb, AlertTriangle } from 'lucide-react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import RamVisualizer from './components/RamVisualizer';

interface ConceptPageProps {
    hierarchy: string[];
    onBack?: () => void;
    onReset?: () => void;
    onNavigate?: (id: string) => void;
    prerequisites?: { id: string; label: string }[];
}

export default function RAM({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6">
            <ConceptHighlight title="The Chef's Dilemma" icon={ChefHat} color="blue">
                <p>
                    Imagine you are a world-class chef (The <InlineHighlight color="blue">CPU</InlineHighlight>) in a massive, professional kitchen. You can chop, mix, and sear at lightning speeds—thousands of actions per second.
                </p>
                <p className="mt-4">
                    Your ingredients are stored in a giant walk-in pantry (The <InlineHighlight color="green">Hard Drive</InlineHighlight>). It holds everything you could ever need—tonnes of flour, thousands of eggs, barrels of spices. It’s huge and reliable.
                </p>
                <p className="mt-4">
                    But there's a problem. The pantry is down the hall.
                </p>
            </ConceptHighlight>

            <ConceptHighlight title="The Problem" color="red" icon={AlertTriangle}>
                <p className="italic text-lg">
                    "If you had to run to the pantry for <em>every single pinch of salt</em>, you’d never get anything done. You'd spend 99% of your time running back and forth and only 1% actually cooking."
                </p>
            </ConceptHighlight>

            <ConceptHighlight title="The Countertop Solution" color="purple" icon={Rocket}>
                <p>
                    You need a workspace right in front of you. A place where you can keep just the ingredients you need <em>right now</em>.
                </p>
                <p className="mt-4 text-lg">
                    This is your fast, accessible countertop. In a computer, we call this <InlineHighlight color="purple">RAM</InlineHighlight> (Random Access Memory).
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-black/20 p-4 rounded-xl border border-purple-500/20">
                        <div className="flex items-center gap-2 mb-2 font-bold text-purple-300">
                            <Rocket className="w-4 h-4" />
                            <h3>It's Fast</h3>
                        </div>
                        <p className="text-sm text-gray-400">
                            Reaching for an onion on the counter takes milliseconds (nanoseconds for a computer).
                        </p>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-amber-500/20">
                        <div className="flex items-center gap-2 mb-2 font-bold text-amber-300">
                            <Lightbulb className="w-4 h-4" />
                            <h3>It's Temporary</h3>
                        </div>
                        <p className="text-sm text-gray-400">
                            The countertop isn't for long-term storage. If the lights go out, or you finish the dish, you wipe the counter clean.
                        </p>
                    </div>
                </div>
            </ConceptHighlight>

            <ConceptHighlight title="The 'Aha!' Moment" color="red" icon={Lightbulb}>
                <p className="text-xl text-gray-200 mb-6">
                    RAM exists because <InlineHighlight color="red">Storage is too slow</InlineHighlight> for the CPU.
                </p>
                <p>
                    When you click "Open Photoshop," the computer isn't running it from the hard drive. It's spending a few seconds copying the Photoshop "ingredients" from the slow Pantry (<InlineHighlight color="green">HDD</InlineHighlight>) to the fast Countertop (<InlineHighlight color="purple">RAM</InlineHighlight>). Once it's there, the CPU can work its magic instantly.
                </p>
            </ConceptHighlight>

            <InteractiveBox title="Experience the Speed Difference" icon={Rocket}>
                <p className="text-center text-sm text-gray-500 mb-4">
                    Launch the simulation to act as the CPU and manage your memory.
                </p>
                <InteractiveTrigger
                    onClick={() => setIsInteractiveOpen(true)}
                    className="mx-auto"
                />
            </InteractiveBox>

            <ConceptHighlight title="Volatility: The Catch" color="amber" icon={AlertTriangle}>
                <p>
                    Why don't we just make the whole hard drive out of RAM? Aside from cost, there's a physics problem. RAM uses electricity to hold data in place (like holding a heavy box up). If you stop paying attention (cut the power), the box drops. The data is gone.
                </p>
            </ConceptHighlight>

            <ConceptHighlight title="Remember" color="green" icon={Lightbulb}>
                <p>
                    <InlineHighlight color="green">Hard Drives</InlineHighlight> (magnetic or atomic storage) are like shelves—they hold things even when the lights are off. That's why you have to "Save" your work. Saving is just moving the finished dish from the temporary Countertop back to the permanent Pantry.
                </p>
            </ConceptHighlight>
        </div>
    );

    return (
        <ConceptContainer
            title="RAM"
            explanation={explanation}
            visualization={<RamVisualizer />}
            hierarchy={hierarchy}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            experiments={[
                "Load a program and watch the transfer delay from Storage to RAM.",
                "Run the CPU and see how essentially instant the access is once data is in RAM.",
                "Cut the power! Observe how Storage survives but RAM is instantly wiped."
            ]}
            {...props}
        />
    );
}
