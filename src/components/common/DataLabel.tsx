import React from 'react';

interface DataLabelProps {
    children: React.ReactNode;
    variant?: 'label' | 'subtext' | 'code' | 'value' | 'title';
    className?: string;
    color?: string; // Optional color override
}

export function DataLabel({
    children,
    variant = 'label',
    className = '',
    color
}: DataLabelProps) {

    const baseStyles = "transition-colors duration-200";

    const variants = {
        label: "text-[10px] uppercase tracking-widest font-bold text-gray-500",
        subtext: "text-xs text-gray-400 font-medium",
        code: "font-mono text-sm bg-black/30 px-1.5 py-0.5 rounded text-gray-300",
        value: "font-mono font-bold text-white",
        title: "text-lg font-semibold text-white tracking-tight"
    };

    const finalColor = color ? `text-${color}` : '';

    return (
        <span className={`${baseStyles} ${variants[variant]} ${finalColor} ${className}`}>
            {children}
        </span>
    );
}
