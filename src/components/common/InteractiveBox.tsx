import React from 'react';
import { MousePointerClick } from 'lucide-react';

interface InteractiveBoxProps {
    /** The interactive content */
    children: React.ReactNode;
    /** Title of the interaction */
    title?: string;
}

export function InteractiveBox({
    children,
    title = "Try It"
}: InteractiveBoxProps) {
    return (
        <div className="bg-black/20 p-4 rounded-xl border border-white/10 my-4">
            <div className="flex items-center gap-2 mb-3">
                <div className="bg-purple-500/20 p-1 rounded-md">
                    <MousePointerClick className="w-3 h-3 text-purple-400" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
                    {title}
                </span>
            </div>
            <div>
                {children}
            </div>
        </div>
    );
}
