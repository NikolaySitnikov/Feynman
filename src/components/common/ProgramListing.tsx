import { motion } from 'framer-motion';
import { ArrowRight, Circle } from 'lucide-react';

export interface Instruction {
    id: number | string;
    code: string;
    description?: string;
}

interface ProgramListingProps {
    instructions: Instruction[];
    currentLine?: number; // Index of the instruction currently being executed
    onLineClick?: (index: number) => void;
    className?: string;
}

export function ProgramListing({
    instructions,
    currentLine,
    onLineClick,
    className = ''
}: ProgramListingProps) {

    return (
        <div className={`flex flex-col bg-black/40 rounded-xl border border-white/10 overflow-hidden ${className}`}>
            {/* Header */}
            <div className="flex items-center gap-2 p-3 border-b border-white/5 bg-white/5">
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Program Memory</span>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1 font-mono text-sm min-h-[200px] custom-scrollbar">
                {instructions.map((inst, index) => {
                    const isActive = currentLine === index;
                    const isPast = currentLine !== undefined && index < currentLine;

                    return (
                        <div
                            key={inst.id}
                            onClick={() => onLineClick && onLineClick(index)}
                            className={`
                                relative flex items-center gap-4 p-2 rounded transition-all duration-200
                                ${isActive
                                    ? 'bg-purple-500/20 text-white border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                                    : isPast
                                        ? 'text-gray-500 opacity-70'
                                        : 'text-gray-400 hover:bg-white/5'
                                }
                                ${onLineClick ? 'cursor-pointer' : ''}
                            `}
                        >
                            {/* Line Number / Status */}
                            <div className="w-8 flex justify-center flex-shrink-0">
                                {isActive ? (
                                    <motion.div layoutId="pc-arrow">
                                        <ArrowRight className="w-4 h-4 text-purple-400" />
                                    </motion.div>
                                ) : (
                                    <span className="text-xs opacity-30 font-mono">{index}</span>
                                )}
                            </div>

                            {/* Code */}
                            <div className="flex-1 font-bold tracking-wide">
                                {inst.code}
                            </div>

                            {/* Comment */}
                            {inst.description && (
                                <div className="hidden sm:block text-xs italic opacity-50 text-right pr-2 max-w-[150px] truncate">
                                    // {inst.description}
                                </div>
                            )}

                            {/* Selection Effect */}
                            {isActive && (
                                <div className="absolute left-0 w-1 h-full bg-purple-500 rounded-l" />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
