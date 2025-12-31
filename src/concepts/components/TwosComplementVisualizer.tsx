import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, ArrowRight, ArrowLeft, Hash, Binary } from 'lucide-react';

interface TwosComplementVisualizerProps {
    value: number;
    setValue: (val: number) => void;
}

export const TwosComplementVisualizer: React.FC<TwosComplementVisualizerProps> = ({ value, setValue }) => {
    // Internal state for view mode
    const [showSigned, setShowSigned] = useState(true);

    const BITS = 4;
    const MAX_VALUE = Math.pow(2, BITS); // 16

    const increment = () => setValue((value + 1) % MAX_VALUE);
    const decrement = () => setValue((value - 1 + MAX_VALUE) % MAX_VALUE);

    // Helpers
    const toBinary = (val: number) => val.toString(2).padStart(BITS, '0');

    // Signed value calculation (Two's Complement)
    const toSigned = (val: number) => {
        if (val >= MAX_VALUE / 2) {
            return val - MAX_VALUE;
        }
        return val;
    };

    // Generate positions for the circle
    const renderCircleSegments = () => {
        const segments = [];
        const radius = 110;
        const center = 150; // SVG center

        for (let i = 0; i < MAX_VALUE; i++) {
            // Angle: start from top ( -90 deg), go clockwise
            const angleDeg = (i / MAX_VALUE) * 360 - 90;
            const angleRad = (angleDeg * Math.PI) / 180;

            const isCurrent = i === value;
            const isNegative = i >= MAX_VALUE / 2;

            segments.push(
                <motion.g
                    key={i}
                    animate={{
                        scale: isCurrent ? 1.2 : 1,
                        opacity: isCurrent ? 1 : 0.6
                    }}
                >
                    {/* Tick mark */}
                    <line
                        x1={center + (radius - 10) * Math.cos(angleRad)}
                        y1={center + (radius - 10) * Math.sin(angleRad)}
                        x2={center + (radius + 5) * Math.cos(angleRad)}
                        y2={center + (radius + 5) * Math.sin(angleRad)}
                        className={`stroke-2 ${isCurrent ? 'stroke-blue-400' : 'stroke-white/20'}`}
                    />

                    {/* Label */}
                    <text
                        x={center + (radius + 25) * Math.cos(angleRad)}
                        y={center + (radius + 25) * Math.sin(angleRad)}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className={`text-xs font-mono font-bold ${isCurrent
                            ? 'fill-blue-400'
                            : isNegative && showSigned
                                ? 'fill-red-400/70'
                                : 'fill-white/60'
                            }`}
                        style={{ fontSize: isCurrent ? '14px' : '10px' }}
                    >
                        {showSigned ? toSigned(i) : i}
                    </text>
                </motion.g>
            );
        }
        return segments;
    };

    return (
        <div className="flex flex-col lg:flex-row gap-12 items-center justify-center w-full max-w-4xl mx-auto">

            {/* Left: Interactive Circle */}
            <div className="relative w-[300px] h-[300px] flex-shrink-0">
                <svg width="300" height="300" viewBox="0 0 300 300">
                    {/* Background Circle */}
                    <circle cx="150" cy="150" r="110" className="stroke-white/5 fill-transparent stroke-[20]" />

                    {/* Danger Zone (Negative part) */}
                    {showSigned && (
                        <path
                            d="M 150 260 A 110 110 0 0 1 150 40"
                            fill="none"
                            className="stroke-red-500/10 stroke-[20]"
                        />
                    )}

                    {/* Ticks and Labels */}
                    {renderCircleSegments()}

                    {/* Center Value */}
                    <g transform={`translate(150, 150)`}>
                        <text
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="fill-white text-3xl font-bold font-mono tracking-wider"
                            y="-10"
                        >
                            {toBinary(value)}
                        </text>
                        <text
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={`text-lg font-bold font-sans ${showSigned && toSigned(value) < 0 ? 'fill-red-400' : 'fill-blue-400'}`}
                            y="25"
                        >
                            {showSigned ? toSigned(value) : value}
                        </text>
                    </g>
                </svg>
            </div>

            {/* Right: Controls & Explanation */}
            <div className="flex flex-col gap-6 w-full max-w-sm">

                {/* Control Panel */}
                <div className="space-y-4">
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm text-gray-400 font-medium">Interpretation</span>
                            <button
                                onClick={() => setShowSigned(!showSigned)}
                                className="px-3 py-1.5 text-xs font-semibold bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded border border-blue-500/30 transition-all flex items-center gap-1.5"
                            >
                                {showSigned ? <Hash className="w-3 h-3" /> : <Binary className="w-3 h-3" />}
                                {showSigned ? "Signed (Two's Comp)" : "Unsigned (Binary)"}
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={decrement}
                                className="flex items-center justify-center gap-2 p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-all active:scale-95 group"
                            >
                                <ArrowLeft className="w-4 h-4 text-gray-400 group-hover:text-white" />
                                <span className="text-sm font-medium text-gray-300 group-hover:text-white">Back (-1)</span>
                            </button>
                            <button
                                onClick={increment}
                                className="flex items-center justify-center gap-2 p-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-all shadow-lg shadow-blue-500/20 active:scale-95 text-white"
                            >
                                <span className="text-sm font-medium">Forward (+1)</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Info Box */}
                    <div className="bg-blue-900/10 border border-blue-500/20 rounded-xl p-4 text-sm leading-relaxed text-blue-100/80">
                        <div className="flex gap-3">
                            <RefreshCcw className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                            <div>
                                {showSigned ? (
                                    <>
                                        <p className="mb-2">
                                            <strong className="text-blue-300">The Odometer Effect:</strong> Rollover connects max positive to min negative.
                                        </p>
                                        <p>
                                            <code className="bg-black/30 px-1 rounded">1111</code> (-1) is just one step behind <code className="bg-black/30 px-1 rounded">0000</code>.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p className="mb-2">
                                            <strong className="text-blue-300">Unsigned Overflow:</strong> Going past 15 resets to 0.
                                        </p>
                                        <p>
                                            Computers ignore the "carry bit" that falls off the end.
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
