import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, Maximize, Minimize, Sparkles } from 'lucide-react';

import { IconButton } from './IconButton';
import { PannableContainer } from './PannableContainer';
import { InteractiveTrigger } from './InteractiveTrigger';

interface ConceptContainerProps {
    title: string;
    explanation: React.ReactNode;
    visualization: React.ReactNode;
    experiments?: string[];
    prerequisites?: { id: string; label: string }[];
    deepDive?: {
        title: string;
        sections: { title: string; content: React.ReactNode }[];
    };
    hierarchy: string[];
    onBack?: () => void;
    onReset?: () => void;

    // Controlled Interactive Mode (Optional)
    // If provided, the parent component controls the open/close state logic
    // and layout/trigger placement. The container will NOT render the default sticky footer.
    isInteractiveOpen?: boolean;
    onInteractiveOpen?: (open: boolean) => void;

    // Navigation props (passed from parent)
    onNavigate?: (conceptId: string) => void;
    prevConcept?: { id: string; label: string };
    nextConcept?: { id: string; label: string };
}

export function ConceptContainer({
    title,
    explanation,
    visualization,
    experiments,
    prerequisites,
    deepDive,
    hierarchy,
    onBack,
    onReset,
    isInteractiveOpen,
    onInteractiveOpen,
    onNavigate,
    prevConcept,
    nextConcept
}: ConceptContainerProps) {
    // Internal state for uncontrolled mode
    const [internalFullScreen, setInternalFullScreen] = useState(false);

    // Controlled vs Uncontrolled logic
    const isControlled = isInteractiveOpen !== undefined;
    const isFullScreen = isControlled ? isInteractiveOpen : internalFullScreen;
    const setIsFullScreen = (value: boolean) => {
        if (isControlled && onInteractiveOpen) {
            onInteractiveOpen(value);
        } else {
            setInternalFullScreen(value);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
            {/* 1. Header Area - Centered & Spacious */}
            <div className="w-full max-w-5xl mx-auto pt-12 px-6 md:px-12">
                {/* Breadcrumbs */}
                <div className="flex flex-col md:flex-row md:items-center gap-4 text-xs font-mono tracking-widest uppercase text-gray-500 mb-6">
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

                            {/* Prerequisites */}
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

                {/* Title */}
                <div className="mb-8">
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                        {title}
                    </h1>
                    <div className="h-1.5 w-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-6" />
                </div>
            </div>

            {/* 2. Reading Content - Centered */}
            <main className="flex-1 w-full max-w-5xl mx-auto px-6 md:px-12 pb-40">
                <div className="prose prose-lg prose-invert prose-p:text-gray-300 prose-headings:text-white max-w-none leading-loose">
                    {explanation}
                </div>

                {/* Prerequisites Helper (redundant if in header, but keeping for flow if needed, hiding for now to clean up) */}

                {/* Deep Dive */}
                {deepDive && (
                    <div className="space-y-6 mt-16 pt-8 border-t border-white/5">
                        <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                            {deepDive.title}
                        </h3>
                        {deepDive.sections.map((section, idx) => (
                            <div key={idx} className="bg-white/5 rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-colors">
                                <h4 className="font-bold text-gray-100 mb-3 text-lg">{section.title}</h4>
                                <div className="text-gray-400 leading-relaxed">
                                    {section.content}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Auto-Embedded Trigger for Uncontrolled Pages */}
                {!isControlled && (
                    <div className="mt-16 pt-8 border-t border-white/5">
                        <InteractiveTrigger
                            onClick={() => setIsFullScreen(true)}
                            label="Ready to Explore?"
                            subLabel="Launch Interactive Mode"
                        />
                    </div>
                )}
            </main>


            {/* FULL SCREEN PORTAL */}
            {isFullScreen && createPortal(
                <div className="fixed inset-0 z-[9999] bg-[#0d0d0d] flex flex-col animate-in fade-in duration-200">
                    {/* Header */}
                    <div className="h-16 px-6 border-b border-white/5 flex justify-between items-center bg-black/20 backdrop-blur-xl">
                        <div className="flex items-center gap-4">
                            <div className="bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                                <span className="text-xs font-bold uppercase tracking-widest text-purple-400 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                                    Interactive Mode
                                </span>
                            </div>
                            <h2 className="text-white font-bold hidden md:block">{title} Visualization</h2>
                        </div>

                        <div className="flex items-center gap-2">
                            {onReset && (
                                <IconButton
                                    icon={RotateCcw}
                                    onClick={onReset}
                                    variant="secondary"
                                    size="sm"
                                    title="Reset Experiment"
                                />
                            )}
                            <IconButton
                                icon={Minimize}
                                onClick={() => setIsFullScreen(false)}
                                variant="primary"
                                size="sm"
                                title="Exit Full Screen"
                            />
                        </div>
                    </div>

                    {/* Panning Canvas Area */}
                    <div className="flex-1 w-full relative overflow-hidden">
                        <PannableContainer>
                            {/* Visualization */}
                            <div className="bg-black/40 p-8 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-sm">
                                {visualization}
                            </div>

                            {/* Experiments Footer */}
                            {experiments && experiments.length > 0 && (
                                <div className="max-w-xl mx-auto grid grid-cols-1 gap-4 w-full">
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 text-center">Try This</h4>
                                    {experiments.map((exp, i) => (
                                        <div key={i} className="flex gap-3 items-start p-3 rounded-lg bg-black/60 border border-white/10 backdrop-blur-xl">
                                            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-bold mt-0.5">
                                                {i + 1}
                                            </span>
                                            <p className="text-sm text-gray-300 leading-snug">{exp}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </PannableContainer>
                    </div>
                </div>,
                document.body
            )}

            {/* 3. Sticky Footer Navigation */}

            <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#0a0a0a]/90 backdrop-blur-xl border-t border-white/10">
                <div className="max-w-5xl mx-auto w-full px-6 md:px-12 py-4 flex justify-between items-center">
                    {prevConcept ? (
                        <button
                            onClick={() => onNavigate && onNavigate(prevConcept.id)}
                            className="group flex flex-col items-start gap-1 p-2 rounded-xl hover:bg-white/5 transition-colors text-left"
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
                            className="group flex flex-col items-end gap-1 p-2 rounded-xl hover:bg-white/5 transition-colors text-right"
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
        </div>
    );
}

