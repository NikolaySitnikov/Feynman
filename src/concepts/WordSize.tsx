import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import WordSizeVisualizer from './components/WordSizeVisualizer';
import { Truck, Map, Calculator, AlertTriangle } from 'lucide-react';

export function WordSize({ hierarchy, ...props }: any) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <>
            {/* 1. The Problem (The Hook) */}
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <span className="p-2 bg-red-500/20 rounded-lg text-red-400">
                        <AlertTriangle className="w-5 h-5" />
                    </span>
                    The Moving Problem
                </h3>
                <p className="text-lg text-gray-300 leading-relaxed">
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
                <p className="text-lg text-gray-300">
                    This is exactly the problem early computers faced. They were trying to move data (numbers, images, text) using the digital equivalent of a bicycle.
                </p>
            </div>

            {/* 2. The Core Idea */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden mt-8">
                <div className="absolute top-0 right-0 p-3 opacity-10">
                    <Truck className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-bold text-blue-400 mb-2">The Native Width</h3>
                <p className="text-gray-300 text-lg">
                    <strong>Word Size</strong> is the size of the "truck" your CPU uses to move data.
                </p>
                <p className="text-gray-400 mt-2">
                    It defines the width of the CPU's registers (its internal workspaces) and the data bus (the highway connecting to memory).
                </p>
            </div>

            {/* 3. Building the Concept */}
            <div className="space-y-6 mt-8">
                <h4 className="text-xl font-semibold text-white">The Evolution of "Traffic"</h4>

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
            </div>

            {/* 4. The "Aha!" Moment - Addressing */}
            <div className="space-y-4 mt-8">
                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <span className="p-2 bg-yellow-500/20 rounded-lg text-yellow-400">
                        <Map className="w-5 h-5" />
                    </span>
                    The Secret "Aha!" - It's About Addresses
                </h3>
                <p className="text-gray-300 leading-relaxed">
                    Here's the part that confuses people: Word Size doesn't just make math faster; it determines <strong>how much memory you can see</strong>.
                </p>
                <p className="text-gray-300">
                    Think of memory addresses as house numbers.
                </p>
                <ul className="space-y-3 mt-2">
                    <li className="flex items-start gap-3 text-gray-400">
                        <Calculator className="w-5 h-5 text-gray-500 mt-1 shrink-0" />
                        <span>
                            If your "address book" is only 32 bits wide, you can only write down 4 billion unique addresses (4GB of RAM).
                        </span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-400">
                        <Map className="w-5 h-5 text-blue-400 mt-1 shrink-0" />
                        <span className="text-gray-300">
                            If you switch to a 64-bit address book, you can write down <strong>18 quintillion</strong> addresses. That's effectively infinite RAM.
                        </span>
                    </li>
                </ul>
            </div>

            {/* 5. Interactive Trigger */}
            <div className="my-12">
                <h3 className="text-xl font-bold text-white mb-4">Try It Yourself: The Data Highway</h3>
                <p className="text-gray-300 mb-6">
                    We've built a simulator that lets you control the width of the CPU's data highway.
                    Try moving <strong>128 bits</strong> of data using an old 8-bit lane versus a modern 64-bit lane.
                </p>
                <InteractiveTrigger
                    onClick={() => setIsInteractiveOpen(true)}
                />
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
