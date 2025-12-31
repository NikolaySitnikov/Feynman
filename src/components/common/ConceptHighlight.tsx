import React from 'react';
import { Lightbulb, type LucideIcon } from 'lucide-react';

interface ConceptHighlightProps {
    /** The main content text */
    children: React.ReactNode;
    /** Title of the highlight block */
    title: string;
    /** Optional custom icon, defaults to Lightbulb */
    icon?: LucideIcon;
    /** Color theme key (blue, purple, etc.) - simple support for now */
    color?: 'blue' | 'purple' | 'green' | 'red' | 'amber';
}

export function ConceptHighlight({
    children,
    title,
    icon: Icon = Lightbulb,
    color = 'blue'
}: ConceptHighlightProps) {

    // Simple color mapping 
    const colors = {
        blue: { bg: 'bg-blue-500/5', border: 'border-blue-500/10', icon: 'text-blue-400' },
        purple: { bg: 'bg-purple-500/5', border: 'border-purple-500/10', icon: 'text-purple-400' },
        green: { bg: 'bg-green-500/5', border: 'border-green-500/10', icon: 'text-green-400' },
        red: { bg: 'bg-red-500/5', border: 'border-red-500/10', icon: 'text-red-400' },
        amber: { bg: 'bg-amber-500/5', border: 'border-amber-500/10', icon: 'text-amber-400' },
    };

    const theme = colors[color] || colors.blue;

    return (
        <div className={`${theme.bg} ${theme.border} border rounded-xl p-6`}>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Icon className={`w-5 h-5 ${theme.icon}`} />
                {title}
            </h3>
            <div className="text-gray-300 leading-relaxed">
                {children}
            </div>
        </div>
    );
}
