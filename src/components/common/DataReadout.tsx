import { DataLabel } from './DataLabel';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface DataReadoutProps {
    /** Labels the data (e.g. "Decimal") */
    label: string;
    /** The value to display */
    value: string | number;
    /** Text color class for the value */
    color?: string; // e.g. "text-purple-400"
    /** Width constraint */
    width?: 'auto' | 'full' | 'fixed';
    /** Optional font size override */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /** Whether to show a copy button on hover */
    showCopy?: boolean;
    /** Whether to use value text as monospace */
    fontMono?: boolean;
    /** Whether to highlight the value background */
    highlight?: boolean;
    className?: string;
}

export function DataReadout({
    label,
    value,
    color = "text-white",
    width = 'auto',
    size = 'lg',
    showCopy = false,
    fontMono = false,
    highlight = false,
    className = ''
}: DataReadoutProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!showCopy) return;
        navigator.clipboard.writeText(String(value));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const widthClasses = {
        auto: 'min-w-[80px]',
        full: 'w-full',
        fixed: 'w-32'
    };

    const sizeClasses = {
        sm: 'text-lg',
        md: 'text-xl',
        lg: 'text-2xl',
        xl: 'text-3xl md:text-4xl'
    };

    return (
        <div
            onClick={showCopy ? handleCopy : undefined}
            className={`
                group relative border rounded-xl p-3 flex flex-col items-center justify-between transition-colors
                ${highlight ? 'bg-purple-500/10 border-purple-500/30' : 'bg-white/5 border-white/10'}
                ${widthClasses[width]}
                ${showCopy ? 'cursor-pointer hover:bg-white/10 hover:border-white/20' : ''}
                ${className}
            `}
        >
            <div className={`
                ${fontMono ? 'font-mono' : 'font-sans'} font-bold ${color} ${sizeClasses[size]} 
                max-w-full text-center leading-tight whitespace-nowrap overflow-hidden text-ellipsis
                selection:bg-white/20
            `}>
                {value}
            </div>

            <DataLabel variant="label" className="mt-1">
                {label}
            </DataLabel>

            {/* Copy Feedback */}
            {showCopy && (
                <div className={`
                    absolute top-1 right-1 p-1 rounded-md transition-opacity duration-200
                    ${copied ? 'text-green-400 opacity-100' : 'text-gray-500 opacity-0 group-hover:opacity-100'}
                `}>
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </div>
            )}
        </div>
    );
}
