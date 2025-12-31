import React, { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { HardDrive, MemoryStick, AlertTriangle, Zap, Archive } from 'lucide-react';
import StorageVisualizer from './components/StorageVisualizer';

export default function Storage(props: any) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-8">
            {/* 1. The Problem */}
            <ConceptHighlight title="The Problem: RAM Has Amnesia" color="amber" icon={AlertTriangle}>
                <p>
                    We know the CPU is the brain and RAM is its super-fast workbench. But RAM has a fatal flaw: <InlineHighlight color="red">it needs power to remember.</InlineHighlight>
                </p>
                <p className="mt-2">
                    The moment you turn off your computer, RAM is wiped clean. If that was your only memory, you'd have to re-type your entire operating system every time you booted up! We need a place to store things <strong>permanently</strong>, even if it's slower.
                </p>
            </ConceptHighlight>

            {/* 2. The Analogy */}
            <div className="prose prose-invert max-w-none">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Archive className="text-blue-400" />
                    The Workbench vs. The Warehouse
                </h3>
                <p>
                    Imagine you are a master carpenter (CPU).
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-300">
                    <li>
                        <strong>RAM is your Workbench:</strong> It's right in front of you. Tools are within arm's reach. You can work incredibly fast, but the space is small, and you clean it off every night.
                    </li>
                    <li>
                        <strong>Storage is the Warehouse:</strong> It's down the hall. It's massive—you can store millions of items there. But to get something, you have to walk over, find it, and carry it back. It takes <em>time</em>.
                    </li>
                </ul>
                <p>
                    The history of storage is simply the story of trying to make that walk to the warehouse faster.
                </p>
            </div>

            {/* 3. The Details (Evolution) */}
            <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-2 text-amber-400 font-bold">
                        <HardDrive className="w-5 h-5" /> HDD
                    </div>
                    <p className="text-sm text-slate-400">
                        <strong>Hard Disk Drive</strong>. Like a record player. A mechanical arm physically moves to read data from spinning magnetic platters.
                        <br /><br />
                        <em>Slow because of physics.</em>
                    </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-2 text-blue-400 font-bold">
                        <MemoryStick className="w-5 h-5" /> SSD
                    </div>
                    <p className="text-sm text-slate-400">
                        <strong>Solid State Drive</strong>. No moving parts. Uses flash memory (like a USB stick). Instant access, but limited by the old cables.
                        <br /><br />
                        <em>Fast, but traffic jammed.</em>
                    </p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-2 text-purple-400 font-bold">
                        <Zap className="w-5 h-5" /> NVMe
                    </div>
                    <p className="text-sm text-slate-400">
                        <strong>Non-Volatile Memory express</strong>. SSD technology plugged directly into the CPU's high-speed lanes (PCIe).
                        <br /><br />
                        <em>Ludicrous Speed.</em>
                    </p>
                </div>
            </div>

            {/* 4. Interactive Moment */}
            <InteractiveBox title="The Seek Time Race" icon={Zap}>
                <p className="mb-4 text-slate-300">
                    The biggest difference isn't just how fast they copy data (bandwidth), but how long it takes to <em>start</em> (latency).
                    An HDD has to wait for the disk to spin and the arm to move. NVMe is instant.
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>

            {/* 5. Aha Moment */}
            <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 p-6 rounded-xl border border-blue-500/20">
                <h3 className="text-lg font-bold text-white mb-2">💡 The Aha Moment</h3>
                <p className="text-slate-300">
                    Why does your old laptop feel slow? It's usually not the CPU. It's the <strong>HDD Seek Time</strong>.
                    While the CPU is waiting for the HDD to find a file, it sits idle for millions of cycles. Upgrading to an SSD eliminates that wait, making everything feel "snappy" even with an old processor.
                </p>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            {...props}
            title="Storage (HDD, SSD, NVMe)"
            explanation={explanation}
            visualization={<StorageVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
        />
    );
}
