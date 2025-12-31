import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import WordSizeVisualizer from './components/WordSizeVisualizer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { Truck, Map, Calculator, AlertTriangle, Box, Zap } from 'lucide-react';

export function WordSize({ hierarchy, ...props }: any) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <>
            const explanation = (
            <div className="space-y-6">
                {/* 1. The Problem (The Hook) */}
                <ConceptHighlight title="The Moving Problem" color="red" icon={AlertTriangle}>
                    <p>
                        Imagine you need to move your entire house to a new city. You have thousands of boxes: books, clothes, dishes, and furniture.
                    </p>
                    <div className="space-y-4 my-6">
                        <p className="text-gray-300 italic pl-6 border-l-2 border-blue-500/30">
                            If you only have a <strong>bicycle</strong> with a small basket, you can only carry one box at a time. To move 1,000 boxes, you need 1,000 trips. It would take years!
                        </p>
                        <p className="text-gray-300 italic pl-6 border-l-2 border-blue-500/30">
                            But if you have a massive <strong>moving truck</strong>, you can load hundreds of boxes at once. You finish the job in a single afternoon.
                        </p>
                    </div>
                    <p>
                        This is exactly the problem early computers faced. They were trying to move data (numbers, images, text) using the digital equivalent of a bicycle.
                    </p>
                </ConceptHighlight>

                {/* 2. The Core Idea */}
                <ConceptHighlight title="The Native Width" color="blue" icon={Truck}>
                    <p className="text-lg">
                        <strong>Word Size</strong> is the size of the "truck" your CPU uses to move data.
                    </p>
                    <p className="text-gray-400 mt-2">
                        It defines the width of the CPU's registers (its internal workspaces) and the data bus (the highway connecting to memory).
                    </p>
                </ConceptHighlight>

                {/* 3. Building the Concept */}
                <ConceptHighlight title="The Evolution of 'Traffic'" color="purple" icon={Box}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                            <div className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">8-bit</div>
                            <div className="text-purple-400 font-bold text-lg mb-1">Packet Size: Tiny</div>
                            <p className="text-sm text-gray-400">
                                Like a bicycle. Can only handle numbers up to <strong>255</strong> in one go. If you want to move the number "1,000", you have to chop it up into pieces.
                            </p>
                        </div>

                        <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                            <div className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">64-bit</div>
                            <div className="text-green-400 font-bold text-lg mb-1">Packet Size: Massive</div>
                            <p className="text-sm text-gray-400">
                                Like a freight train. Can handle numbers up to <strong>18 Quintillion</strong> in a single cycle. Complex math is instant.
                            </p>
                        </div>
                    </div>
                </ConceptHighlight>

                {/* 4. The "Aha!" Moment - Addressing */}
                <ConceptHighlight title="The Secret 'Aha!' - It's About Addresses" color="yellow" icon={Map}>
                    <p>
                        Here's the part that confuses people: Word Size doesn't just make math faster; it determines <strong>how much memory you can see</strong>.
                    </p>
                    <p className="mt-4">
                        Think of memory addresses as house numbers.
                    </p>
                    <ul className="space-y-3 mt-4">
                        <li className="flex items-start gap-3 text-gray-300">
                            <Calculator className="w-5 h-5 text-gray-500 mt-1 shrink-0" />
                            <span>
                                If your "address book" is only 32 bits wide, you can only write down 4 billion unique addresses (<InlineHighlight color="red">4GB of RAM</InlineHighlight>).
                            </span>
                        </li>
                        <li className="flex items-start gap-3 text-gray-300">
                            <Map className="w-5 h-5 text-blue-400 mt-1 shrink-0" />
                            <span>
                                If you switch to a 64-bit address book, you can write down <strong>18 quintillion</strong> addresses. That's effectively <InlineHighlight color="green">infinite RAM</InlineHighlight>.
                            </span>
                        </li>
                    </ul>
                </ConceptHighlight>

                {/* 5. Interactive Trigger */}
                <InteractiveBox title="Try It Yourself: The Data Highway" icon={Zap}>
                    <p className="text-gray-300 mb-4">
                        We've built a simulator that lets you control the width of the CPU's data highway.
                        Try moving <strong>128 bits</strong> of data using an old 8-bit lane versus a modern 64-bit lane.
                    </p>
                    <InteractiveTrigger
                        onClick={() => setIsInteractiveOpen(true)}
                    />
                </InteractiveBox>
            </div>
        </>
    );

    return (
        <ConceptContainer
            title="Word Size"
            hierarchy={hierarchy}
            explanation={explanation}
            visualization={<WordSizeVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            {...props}
        />
    );
}
