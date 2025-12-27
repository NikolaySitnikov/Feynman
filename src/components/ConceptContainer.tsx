import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical } from 'lucide-react';

interface ConceptContainerProps {
    title: string;
    explanation: React.ReactNode;
    visualization: React.ReactNode;
    experiments: string[];
}

export function ConceptContainer({ title, explanation, visualization, experiments }: ConceptContainerProps) {
    return (
        <div className="max-w-7xl mx-auto p-6 md:p-10 space-y-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    {title}
                </h1>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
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
                </motion.div>

                {/* Right Column: Interactive Visualization */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="glass-panel p-1 border-white/10 shadow-2xl shadow-purple-900/20"
                    >
                        <div className="bg-black/40 rounded-lg overflow-hidden min-h-[400px] relative flex flex-col">
                            {/* Visualization Toolbar/Header? */}
                            <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-white/10 backdrop-blur rounded-full text-xs font-mono text-white/50 border border-white/5">
                                Interactive
                            </div>

                            {/* The Actual Component */}
                            <div className="flex-1 p-6 flex flex-col justify-center">
                                {visualization}
                            </div>
                        </div>
                    </motion.div>

                    {/* Experiments Section */}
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
                </div>
            </div>
        </div>
    );
}
