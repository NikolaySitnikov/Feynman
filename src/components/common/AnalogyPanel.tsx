import React from 'react';
import { AlertTriangle, type LucideIcon } from 'lucide-react';

interface AnalogyPanelProps {
    /** The main analogy text */
    children: React.ReactNode;
    /** Optional title, defaults to "Analogy" */
    title?: string;
    /** Optional custom icon, defaults to AlertTriangle */
    icon?: LucideIcon;
}

export function AnalogyPanel({
    children,
    title = "Analogy",
    icon: Icon = AlertTriangle
}: AnalogyPanelProps) {
    return (
        <div className="flex gap-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
            <Icon className="w-6 h-6 text-yellow-500 flex-shrink-0" />
            <div className="space-y-1">
                <h4 className="text-yellow-500 font-bold text-sm uppercase tracking-wide">{title}</h4>
                <div className="text-sm text-yellow-200/80 leading-relaxed">
                    {children}
                </div>
            </div>
        </div>
    );
}
