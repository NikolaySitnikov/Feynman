import { motion } from 'framer-motion';
import { Sparkles, Maximize, Play } from 'lucide-react';

interface InteractiveTriggerProps {
    onClick: () => void;
    className?: string;
    label?: string;
    subLabel?: string;
}

export function InteractiveTrigger({
    onClick,
    className = "",
    label = "Ready to Explore?",
    subLabel = "Launch Interactive Mode"
}: InteractiveTriggerProps) {
    return (
        <div className={`flex justify-center my-12 ${className}`}>
            <motion.button
                onClick={onClick}
                className="group relative flex items-center gap-5 pl-5 pr-8 py-4 rounded-full bg-[#121212] border border-purple-500/30 shadow-[0_0_40px_-10px_rgba(168,85,247,0.3)] hover:shadow-[0_0_60px_-10px_rgba(168,85,247,0.5)] hover:border-purple-500/50 transition-all overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                {/* Background Gradient Shine */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon Container */}
                <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                    <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                </div>

                {/* Text */}
                <div className="flex flex-col items-start relative z-10">
                    <span className="text-xs font-bold text-purple-400 tracking-widest uppercase mb-0.5 group-hover:text-purple-300 transition-colors">
                        {label}
                    </span>
                    <span className="text-lg font-medium text-white group-hover:text-white transition-colors">
                        {subLabel}
                    </span>
                </div>

                {/* Sparkle Decoration */}
                <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 text-purple-500/10 rotate-12 group-hover:rotate-45 transition-transform duration-700 pointer-events-none" />
            </motion.button>
        </div>
    );
}
