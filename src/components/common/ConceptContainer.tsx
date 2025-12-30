import React from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

import { IconButton } from './IconButton';

interface ConceptContainerProps {
    title: string;
    explanation: React.ReactNode;
    visualization: React.ReactNode;
    hierarchy: string[]; // e.g. ["Part 1", "Binary"]
    prerequisites?: { id: string; label: string }[];
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
    onReset?: () => void;
    experiments?: string[];
    resources?: { title: string; content: React.ReactNode }[];
    deepDive?: { title: string; sections: { title: string; content: React.ReactNode }[] };
}

export function ConceptContainer({
    title,
    explanation,
    visualization,
    hierarchy,
    prerequisites,
    onNavigate,
    onBack,
    prevConcept,
    nextConcept,
    onReset,
    experiments,
    deepDive
}: ConceptContainerProps) {

    return (
        <div className="flex flex-col h-full max-w-[1600px] mx-auto p-4 md:p-6 gap-6">

            {/* 1. Header Area */}
            <header className="flex flex-col gap-4 mb-2">
                {/* Top Row: Back + Breadcrumbs */}
                <div className="flex flex-col md:flex-row md:items-center gap-4 text-xs font-mono tracking-widest uppercase text-gray-500">
                    <div className="flex items-center gap-4">
                        {onBack && (
                            <button
                                onClick={onBack}
                                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                            >
                                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                <span>Back</span>
                            </button>
                        )}

                        <div className="flex flex-wrap items-center gap-2">
                            {hierarchy.map((item, i) => (
                                <React.Fragment key={i}>
                                    {i > 0 && <span className="opacity-30">/</span>}
                                    <span className={i === hierarchy.length - 1 ? "text-gray-300" : ""}>
                                        {item}
                                    </span>
                                </React.Fragment>
                            ))}

                            {/* Prerequisites inline with breadcrumbs */}
                            {prerequisites && prerequisites.length > 0 && (
                                <>
                                    <div className="w-px h-3 bg-white/10 mx-2" />
                                    <span className="opacity-50">Prereq:</span>
                                    {prerequisites.map((p) => (
                                        <button
                                            key={p.id}
                                            onClick={() => onNavigate && onNavigate(p.id)}
                                            className="px-1.5 py-0.5 bg-white/5 hover:bg-white/10 rounded text-purple-300 border border-purple-500/20 transition-colors"
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Title Row */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        {title}
                    </h1>
                    <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-3" />
                </div>
            </header>

            {/* 2. Main Split View */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">

                {/* Left: Explanation Panel (Scrollable) */}
                <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
                    {/* Core Text */}
                    <div className="prose prose-invert prose-p:text-gray-300 prose-headings:text-white max-w-none">
                        {explanation}
                    </div>

                    {/* Prerequisites */}
                    {prerequisites && prerequisites.length > 0 && (
                        <div className="bg-blue-500/5 border border-blue-500/10 rounded-xl p-4">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Prerequisites</h4>
                            <div className="flex flex-wrap gap-2">
                                {prerequisites.map(p => (
                                    <button
                                        key={p.id}
                                        onClick={() => onNavigate && onNavigate(p.id)}
                                        className="text-sm bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full transition-colors"
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Deep Dive (Optional) */}
                    {deepDive && (
                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                {deepDive.title}
                            </h3>
                            {deepDive.sections.map((section, idx) => (
                                <div key={idx} className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors">
                                    <h4 className="font-bold text-gray-200 mb-2">{section.title}</h4>
                                    <div className="text-sm text-gray-400 leading-relaxed">
                                        {section.content}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right: Visualization Panel (Interactive) */}
                <div className="lg:col-span-8 flex flex-col bg-black/20 rounded-3xl border border-white/5 overflow-hidden relative shadow-2xl">
                    {/* Visualizer Header */}
                    <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start pointer-events-none z-10">
                        <div className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 pointer-events-auto">
                            <span className="text-xs font-bold uppercase tracking-widest text-purple-400 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                                Interactive
                            </span>
                        </div>

                        {onReset && (
                            <IconButton
                                icon={RotateCcw}
                                onClick={onReset}
                                variant="secondary"
                                size="sm"
                                className="pointer-events-auto backdrop-blur-md bg-black/50 hover:bg-white/10"
                                title="Reset Experiment"
                            />
                        )}
                    </div>

                    {/* Canvas Area */}
                    <div className="flex-1 p-6 md:p-10 flex items-center justify-center overflow-auto min-h-[500px] lg:min-h-0">
                        {visualization}
                    </div>

                    {/* Footer: Experiments (if any) */}
                    {experiments && experiments.length > 0 && (
                        <div className="bg-black/40 border-t border-white/5 p-4 md:p-6 backdrop-blur-xl">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Try This</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {experiments.map((exp, i) => (
                                    <div key={i} className="flex gap-3 items-start p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-bold mt-0.5">
                                            {i + 1}
                                        </span>
                                        <p className="text-sm text-gray-300 leading-snug">{exp}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* 3. Footer Navigation */}
            <div className="flex justify-between items-center pt-6 border-t border-white/5 mt-auto">
                {prevConcept ? (
                    <button
                        onClick={() => onNavigate && onNavigate(prevConcept.id)}
                        className="group flex flex-col items-start gap-1 p-4 rounded-xl hover:bg-white/5 transition-colors text-left"
                    >
                        <span className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1 group-hover:text-gray-400">
                            <ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-1" /> Previous
                        </span>
                        <span className="text-lg font-bold text-gray-300 group-hover:text-white transition-colors">
                            {prevConcept.label}
                        </span>
                    </button>
                ) : <div />}

                {nextConcept ? (
                    <button
                        onClick={() => onNavigate && onNavigate(nextConcept.id)}
                        className="group flex flex-col items-end gap-1 p-4 rounded-xl hover:bg-white/5 transition-colors text-right"
                    >
                        <span className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1 group-hover:text-gray-400">
                            Next <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                        </span>
                        <span className="text-lg font-bold text-gray-300 group-hover:text-white transition-colors">
                            {nextConcept.label}
                        </span>
                    </button>
                ) : <div />}
            </div>
        </div>
    );
}

