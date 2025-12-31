
import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { AlertTriangle, Zap, ShoppingCart, Layers } from 'lucide-react';
import CPUCacheVisualizer from './components/CPUCacheVisualizer';
import { getConceptHierarchy } from '../lib/navigation';

export default function CPUCache() {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);
    const hierarchy = getConceptHierarchy('cpu-cache');

    const explanation = (
        <div className="space-y-6">
            <ConceptHighlight title="The Problem: The Speed Gap" color="red" icon={AlertTriangle}>
                <p>
                    Your CPU is a Formula 1 car. Your RAM (Main Memory) is a guy on a bicycle.
                </p>
                <p className="mt-2">
                    If the CPU had to wait for RAM every single time it needed a number, it would spend
                    99% of its life <InlineHighlight color="red">doing absolutely nothing</InlineHighlight>.
                    Accessing RAM takes hundreds of clock cycles—an eternity in CPU time.
                    We need a way to feed the beast without making it wait.
                </p>
            </ConceptHighlight>

            <h3 className="text-xl font-bold text-slate-200 mt-8">The Solution: The Kitchen Analogy</h3>

            <p className="text-slate-300 leading-relaxed">
                Imagine you are a professional chef (the <InlineHighlight color="blue">CPU</InlineHighlight>) in a high-pressure kitchen.
                Your job is to chop vegetables as fast as possible.
            </p>

            <ul className="list-none space-y-4 pl-4 border-l-2 border-slate-800 my-6">
                <li className="relative">
                    <span className="absolute -left-[25px] top-0 bg-slate-800 p-1 rounded-full"><Layers size={14} className="text-emerald-400" /></span>
                    <strong className="text-emerald-400">L1 Cache (The Cutting Board)</strong>
                    <p className="text-sm text-slate-400 mt-1">
                        Tiny, but instant. This is the pile of carrots right on your cutting board.
                        You can grab one in 0 seconds. It only holds a few items, but they are exactly what you're working on <em>right now</em>.
                    </p>
                </li>
                <li className="relative">
                    <span className="absolute -left-[25px] top-0 bg-slate-800 p-1 rounded-full"><Layers size={14} className="text-teal-400" /></span>
                    <strong className="text-teal-400">L2 Cache (The Countertop)</strong>
                    <p className="text-sm text-slate-400 mt-1">
                        Close by. This is the pile of veggies on the counter next to you.
                        Grabbing one takes 1 second. It holds more than the cutting board, but it's slightly slower.
                    </p>
                </li>
                <li className="relative">
                    <span className="absolute -left-[25px] top-0 bg-slate-800 p-1 rounded-full"><Layers size={14} className="text-cyan-400" /></span>
                    <strong className="text-cyan-400">L3 Cache (The Fridge)</strong>
                    <p className="text-sm text-slate-400 mt-1">
                        A bit of a walk. This is the fridge in the corner.
                        Takes 5 seconds to walk there. It holds a lot of ingredients, shared by all the chefs (Cores).
                    </p>
                </li>
                <li className="relative">
                    <span className="absolute -left-[25px] top-0 bg-slate-800 p-1 rounded-full"><ShoppingCart size={14} className="text-rose-400" /></span>
                    <strong className="text-rose-400">RAM (The Grocery Store)</strong>
                    <p className="text-sm text-slate-400 mt-1">
                        <em>Painfully slow.</em> This is driving to the supermarket.
                        Takes 10 minutes (hundreds of cycles). You only go here if you absolutely have to, and when you do,
                        you buy in bulk to fill up your fridge (L3) and counter (L2).
                    </p>
                </li>
            </ul>

            <InteractiveBox title="Try It Yourself" icon={Zap}>
                <p className="text-gray-300 mb-4">
                    Experience the hierarchy yourself. Watch how data moves from the "Store" (RAM)
                    step-by-step closer to the "Chef" (CPU), and see how fast it is once it's cached.
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>

            <h3 className="text-xl font-bold text-slate-200 mt-8">The "Aha!" Moment 💡</h3>
            <p className="text-slate-300 leading-relaxed">
                Computer programs aren't random. They tend to use the same data over and over (like a loop variable).
                Because of this <InlineHighlight color="amber">locality</InlineHighlight>,
                caches can predict what you need with 90%+ accuracy.
                Even though RAM is slow, your computer <em>feels</em> fast because the CPU almost never talks to RAM directly—it talks to the cache.
            </p>
        </div>
    );

    return (
        <ConceptContainer
            title="CPU Cache (L1, L2, L3)"
            explanation={explanation}
            visualization={<CPUCacheVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            hierarchy={hierarchy}
            prerequisites={[
                { id: 'cpu', label: 'CPU' },
                { id: 'ram', label: 'RAM' }
            ]}
        />
    );
}
