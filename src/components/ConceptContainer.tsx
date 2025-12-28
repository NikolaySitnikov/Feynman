import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, ArrowLeft, ArrowUpRight, RotateCcw, BookOpen } from 'lucide-react';

interface ConceptContainerProps {
    title: string;
    explanation: React.ReactNode;
    visualization: React.ReactNode;
    experiments: string[];
    resources?: { title: string; content: React.ReactNode }[];
    deepDive?: {
        title: string;
        description?: string;
        sections: { title: string; content: React.ReactNode }[];
    };
    hierarchy?: string[];
    prerequisites?: { label: string; id: string }[];
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    onReset?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}

export function ConceptContainer({
    title,
    explanation,
    visualization,
    experiments,
    resources = [],
    deepDive,
    hierarchy = [],
    prerequisites = [],
    onNavigate,
    onBack,
    onReset,
    prevConcept,
    nextConcept
}: ConceptContainerProps) {
    return (
        <div className="max-w-7xl mx-auto p-6 md:p-10 pb-20">
            {/* Header - Sticky */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sticky top-0 z-20 -mx-6 md:-mx-10 px-6 md:px-10 py-6 mb-8 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 transition-all"
            >
                {/* Header Row: Back + Breadcrumbs + Nav */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-4">
                        {/* Back Button */}
                        <button
                            onClick={onBack}
                            disabled={!onBack}
                            className={`
                                flex items-center gap-2 text-sm text-gray-400 transition-colors group
                                ${onBack
                                    ? 'hover:text-white cursor-pointer opacity-100'
                                    : 'opacity-0 pointer-events-none cursor-default'
                                }
                            `}
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Back
                        </button>

                        {/* Hierarchy Breadcrumbs */}
                        {(hierarchy.length > 0 || prerequisites.length > 0) && (
                            <div className="flex flex-wrap items-center gap-4 text-xs font-mono tracking-widest uppercase text-gray-500">
                                {hierarchy.map((item, i) => (
                                    <span key={i} className="flex items-center gap-2">
                                        {i > 0 && <span className="text-gray-700">/</span>}
                                        {item}
                                    </span>
                                ))}
                                {prerequisites.length > 0 && (
                                    <div className="flex items-center gap-2 border-l border-white/10 pl-4">
                                        <span>Prereq:</span>
                                        {prerequisites.map(p => (
                                            <button
                                                key={p.id}
                                                onClick={() => onNavigate?.(p.id)}
                                                disabled={!onNavigate}
                                                className={`
                                                flex items-center gap-1 px-1.5 py-0.5 bg-white/5 rounded text-purple-300 border border-purple-500/20
                                                ${onNavigate ? 'hover:bg-purple-500/20 hover:border-purple-500/40 cursor-pointer transition-colors' : ''}
                                            `}
                                            >
                                                {p.label}
                                                {onNavigate && <ArrowUpRight className="w-3 h-3 opacity-50" />}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Top Navigation Control */}
                    {(prevConcept || nextConcept) && (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => prevConcept && onNavigate?.(prevConcept.id)}
                                disabled={!prevConcept}
                                className={`
                                    flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all
                                    ${prevConcept
                                        ? 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 cursor-pointer'
                                        : 'opacity-30 border-transparent cursor-not-allowed text-gray-600'}
                                `}
                                title={prevConcept ? `Previous: ${prevConcept.label}` : 'No previous concept'}
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span className="text-sm font-medium hidden sm:inline">Prev</span>
                            </button>

                            <button
                                onClick={() => nextConcept && onNavigate?.(nextConcept.id)}
                                disabled={!nextConcept}
                                className={`
                                    flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all
                                    ${nextConcept
                                        ? 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 cursor-pointer'
                                        : 'opacity-30 border-transparent cursor-not-allowed text-gray-600'}
                                `}
                                title={nextConcept ? `Next: ${nextConcept.label}` : 'No next concept'}
                            >
                                <span className="text-sm font-medium hidden sm:inline">Next</span>
                                <ArrowLeft className="w-4 h-4 rotate-180" />
                            </button>
                        </div>
                    )}
                </div>

                <div className="mt-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        {title}
                    </h1>
                    <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-2" />
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Left Column: Explanation */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-6 prose prose-invert prose-lg max-w-none text-gray-300/90 leading-relaxed"
                >
                    {explanation}

                    {/* Resources Section */}
                    {resources.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-4 pt-8 border-t border-white/10"
                        >
                            <div className="flex items-center gap-3 text-blue-400 font-semibold">
                                <BookOpen className="w-5 h-5" />
                                <h3 className="m-0 text-lg">Related Resources</h3>
                            </div>
                            <div className="space-y-4 not-prose">
                                {resources.map((resource, idx) => (
                                    <div key={idx} className="glass-panel overflow-hidden border-l-4 border-l-blue-500">
                                        <div className="px-6 py-3 border-b border-white/5 bg-white/5 font-medium text-sm text-blue-200">
                                            {resource.title}
                                        </div>
                                        <div className="bg-black/20 p-4 text-sm">
                                            {resource.content}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Deep Dive Section */}
                    {deepDive && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-4 pt-8 border-t border-white/10"
                        >
                            <div className="flex items-center gap-3 text-white font-bold">
                                <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                                <h3 className="m-0 text-lg">{deepDive.title}</h3>
                            </div>
                            {deepDive.description && (
                                <p className="text-gray-400 text-sm">{deepDive.description}</p>
                            )}
                            <div className="space-y-6 not-prose">
                                {deepDive.sections.map((section, idx) => (
                                    <div key={idx}>
                                        <h4 className={`font-bold mb-1 ${idx % 3 === 0 ? 'text-green-300' :
                                            idx % 3 === 1 ? 'text-blue-300' :
                                                'text-orange-300'
                                            }`}>
                                            {section.title}
                                        </h4>
                                        <div className="text-sm text-gray-400">
                                            {section.content}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </motion.div>

                {/* Right Column: Interactive Visualization */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="glass-panel p-1 border-white/10"
                    >
                        <div className="bg-black/40 rounded-lg overflow-hidden min-h-[500px] flex flex-col">
                            {/* Visualization Toolbar (Static Header) */}
                            <div className="flex items-center justify-end gap-2 p-4 border-b border-white/5 bg-white/5">
                                {onReset && (
                                    <button
                                        onClick={onReset}
                                        className="p-1.5 bg-white/10 hover:bg-white/20 backdrop-blur rounded-full text-white/50 hover:text-white border border-white/5 shadow-lg transition-colors"
                                        title="Reset Visualization"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                )}
                                <div className="px-3 py-1 bg-white/10 backdrop-blur rounded-full text-xs font-mono text-white/50 border border-white/5 shadow-lg flex items-center">
                                    Interactive
                                </div>
                            </div>

                            {/* The Actual Component */}
                            <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center relative">
                                {visualization}
                            </div>
                        </div>
                    </motion.div>

                    {/* Experiments Section */}
                    {experiments.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="glass-panel p-6 border-l-4 border-l-purple-500"
                        >
                            <div className="flex items-center gap-3 mb-4 text-purple-400 font-semibold">
                                <FlaskConical className="w-5 h-5" />
                                <h3>Experiments to Try</h3>
                            </div>
                            <ul className="space-y-3">
                                {experiments.map((experiment, idx) => (
                                    <li key={idx} className="flex gap-3 text-sm text-gray-300">
                                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-mono text-purple-400 border border-white/10">
                                            {idx + 1}
                                        </span>
                                        <span>{experiment}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}


                </div>
            </div>
        </div>
    );
}
