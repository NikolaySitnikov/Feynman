import React from 'react';

interface InlineHighlightProps {
    children: React.ReactNode;
    color?: 'blue' | 'purple' | 'green' | 'red' | 'amber' | 'orange';
    className?: string;
}

export function InlineHighlight({
    children,
    color = 'blue',
    className = ""
}: InlineHighlightProps) {
    const colors = {
        blue: "text-blue-300 font-bold",
        purple: "text-purple-300 font-bold",
        green: "text-green-300 font-bold",
        red: "text-red-300 font-bold",
        amber: "text-amber-300 font-bold",
        orange: "text-orange-300 font-bold",
    };

    return (
        <span className={`${colors[color] || colors.blue} ${className}`}>
            {children}
        </span>
    );
}
