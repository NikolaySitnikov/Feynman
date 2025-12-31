import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';

export function Bit(props: any) {
    const [switches, setSwitches] = useState([false, false]); // 2 bits initially
    const [showThirdBit, setShowThirdBit] = useState(false);
    const [isInteractive, setIsInteractive] = useState(false);

    const toggleSwitch = (index: number) => {
        const newSwitches = [...switches];
        newSwitches[index] = !newSwitches[index];
        setSwitches(newSwitches);
    };

    const decimalValue = switches.reduce((acc, on, i) => {
        const power = switches.length - 1 - i;
        return acc + (on ? Math.pow(2, power) : 0);
    }, 0);

    const patternCount = Math.pow(2, switches.length);

    // Feynman-style Explanation
    const explanation = (
        <>
            {/* 1. THE PROBLEM */}
            <ConceptHighlight title="The Problem" color="red" icon={AlertTriangle}>
                <p className="leading-relaxed">
                    Imagine you have a friend who lives on a distant mountain top. You want to tell them a number,
                    but they can't hear you. You only have a powerful flashlight.
                </p>
                <p className="leading-relaxed">
                    How do you "speak" using only light?
                </p>
                <p className="leading-relaxed">
                    You can't shout "Five!". But you <em>can</em> turn the light <InlineHighlight color="amber">ON</InlineHighlight> or <InlineHighlight color="amber">OFF</InlineHighlight>.
                    That is the fundamental constraint of a computer processor. It's just a rock (silicon) infused with
                    billions of tiny switches. It doesn't know "A" or "Z". It only knows "Current Flowing" (1) or "No Current" (0).
                </p>
            </ConceptHighlight>

            <div className="my-8"></div>

            {/* 2. THE ANALOGY */}
            <ConceptHighlight title="The Solution: The Bit" color="blue" icon={Lightbulb}>
                <div className="bg-purple-500/10 border-l-4 border-purple-500 p-4 rounded-r-xl mb-4">
                    <p className="italic text-purple-200">
                        "Bit" is short for <InlineHighlight color="purple">Bi</InlineHighlight>nary <InlineHighlight color="purple">Di</InlineHighlight>git.
                        It is the atom of information.
                    </p>
                </div>
                <p>
                    A single switch is boring. It can only say two things: "Yes/No", "True/False", "On/Off".
                    But what if we add a second switch?
                </p>
            </ConceptHighlight>

            <InteractiveBox title="Try It Yourself">
                <div className="space-y-4">
                    <InteractiveTrigger onClick={() => setIsInteractive(true)} className="my-4" />
                    <p className="text-sm text-gray-400 text-center">
                        In the visualization, toggle the switches. Watch how the <strong>Decimal Value</strong> changes instantly.
                        Can you create the number {patternCount - 1}?
                    </p>
                </div>
            </InteractiveBox>

            {/* 3. THE AHA MOMENT */}
            <ConceptHighlight title="The 'Aha!' Moment" color="green" icon={Sparkles}>
                <p className="mb-4">
                    Here is the magic trick: We don't care about the electricity. We care about the <InlineHighlight color="green">Pattern</InlineHighlight>.
                </p>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2 font-mono text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-gray-400">OFF - OFF</span>
                        <span className="text-gray-500">Pattern 0</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-400">OFF - <span className="text-amber-400">ON</span></span>
                        <span className="text-gray-500">Pattern 1</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-400"><span className="text-amber-400">ON</span> - OFF</span>
                        <span className="text-gray-500">Pattern 2</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-white font-bold"><span className="text-amber-400">ON</span> - <span className="text-amber-400">ON</span></span>
                        <span className="text-white font-bold">Pattern 3</span>
                    </div>
                </div>
                <p className="mt-4">
                    With just two switches, we can distinguish 4 unique states. If we agree that "Pattern 3" means "Pizza",
                    suddenly we are sending complex messages just by flipping switches!
                </p>
            </ConceptHighlight>
        </>
    );

    const visualization = (
        <div className="flex flex-col items-center justify-center h-full min-h-[400px] gap-12 w-full max-w-2xl mx-auto px-4">

            {/* Screen / Readout Area */}
            <div className="w-full flex justify-between items-end gap-4 relative">
                <div className="absolute -inset-4 bg-purple-500/5 blur-2xl rounded-full" />

                {/* Patterns Count */}
                <div className="flex flex-col gap-1 z-10">
                    <span className="text-xs uppercase tracking-widest text-gray-500">Combinations</span>
                    <span className="text-2xl font-mono text-gray-400 flex items-baseline gap-1">
                        {patternCount} <span className="text-xs text-gray-600">states</span>
                    </span>
                </div>

                {/* Main Value Display */}
                <div className="flex flex-col items-end gap-1 z-10 text-right">
                    <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Value</span>
                    <motion.div
                        key={decimalValue}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-6xl md:text-8xl font-black text-white tracking-tighter"
                        style={{ textShadow: `0 0 40px ${switches.some(s => s) ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255,255,255,0.1)'}` }}
                    >
                        {decimalValue}
                    </motion.div>
                </div>
            </div>

            {/* THE SWITCHES */}
            <div className="flex gap-4 md:gap-8 items-center justify-center p-8 bg-black/40 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-sm">
                {switches.map((isOn, index) => (
                    <div key={index} className="flex flex-col items-center gap-4">

                        <div className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-1">
                            Bit {switches.length - 1 - index}
                        </div>

                        {/* Switch Component */}
                        <div
                            role="switch"
                            aria-checked={isOn}
                            tabIndex={0}
                            onClick={() => toggleSwitch(index)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    toggleSwitch(index);
                                }
                            }}
                            className="relative w-20 h-32 md:w-24 md:h-40 rounded-2xl bg-[#1a1a20] border-2 border-[#2a2a35] cursor-pointer group shadow-inner overflow-hidden focus:outline-none focus:ring-2 focus:ring-purple-500 hover:border-purple-500/50 transition-colors"
                        >
                            {/* Glow Effect when ON */}
                            <motion.div
                                initial={false}
                                animate={{ opacity: isOn ? 1 : 0 }}
                                className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-blue-500/20"
                            />

                            {/* The Toggle Handle */}
                            <motion.div
                                layout
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                className={`
                                    absolute left-1 right-1 h-1/2 rounded-xl shadow-xl flex items-center justify-center
                                    ${isOn
                                        ? 'bottom-1 bg-gradient-to-br from-purple-500 to-blue-600 shadow-purple-900/40'
                                        : 'top-1 bg-gradient-to-br from-gray-700 to-gray-800 shadow-black/50'
                                    }
                                `}
                            >
                                {/* Grip/Tactile lines */}
                                <div className="space-y-1 opacity-30">
                                    <div className="w-8 h-0.5 bg-white rounded-full" />
                                    <div className="w-8 h-0.5 bg-white rounded-full" />
                                    <div className="w-8 h-0.5 bg-white rounded-full" />
                                </div>
                            </motion.div>

                            {/* Label inside switch */}
                            <div className="absolute inset-0 flex flex-col justify-between p-3 pointer-events-none">
                                <span className={`text-center text-xs font-bold transition-colors ${!isOn ? 'text-gray-400' : 'text-gray-700'}`}>0</span>
                                <span className={`text-center text-xs font-bold transition-colors ${isOn ? 'text-white' : 'text-gray-700'}`}>1</span>
                            </div>
                        </div>

                        {/* Value contribution indicator */}
                        <div className={`
                            text-sm font-mono transition-colors duration-300
                            ${isOn ? 'text-purple-400' : 'text-gray-700'}
                        `}>
                            {isOn ? `+${Math.pow(2, switches.length - 1 - index)}` : '0'}
                        </div>
                    </div>
                ))}
            </div>

            {/* Experiment: Add Bit */}
            {!showThirdBit && (
                <button
                    onClick={() => {
                        setShowThirdBit(true);
                        setSwitches([false, false, false]); // Reset to 3 bits
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors text-sm border border-white/5"
                >
                    <Zap className="w-4 h-4" />
                    Experiment: Add a 3rd Bit?
                </button>
            )}

            {showThirdBit && (
                <div className="text-center space-y-1 animate-in fade-in slide-in-from-bottom-4">
                    <p className="text-sm text-gray-400">
                        With 3 switches, how many patterns?
                    </p>
                    <p className="text-xl font-bold text-white">2 × 2 × 2 = 8</p>
                </div>
            )}
        </div>
    );

    return (
        <ConceptContainer
            title="Bit"
            explanation={explanation}
            visualization={visualization}
            onReset={() => {
                setSwitches([false, false]);
                setShowThirdBit(false);
            }}
            isInteractiveOpen={isInteractive}
            onInteractiveOpen={setIsInteractive}
            {...props}
        />
    );
}

// Named export for registry mapping to find it easily
export default Bit;
