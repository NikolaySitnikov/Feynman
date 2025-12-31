import { Sliders } from 'lucide-react';
import { DataLabel } from './DataLabel';

interface InputSliderProps {
    value: number;
    min: number;
    max: number;
    onChange: (value: number) => void;
    label?: string;
    /** Optional formatting for the displayed value */
    formatValue?: (val: number) => string | number;
    /** Disable interaction */
    disabled?: boolean;
    className?: string;
}

export function InputSlider({
    value,
    min,
    max,
    onChange,
    label,
    formatValue = (v) => v,
    disabled = false,
    className = ''
}: InputSliderProps) {
    return (
        <div className={`flex flex-col gap-2 w-full ${className}`}>
            {/* Header info */}
            {(label) && (
                <div className="flex justify-between items-end px-1">
                    <DataLabel variant="label">{label}</DataLabel>
                    <span className="font-mono text-sm font-bold text-purple-400">
                        {formatValue(value)}
                    </span>
                </div>
            )}

            {/* Control */}
            <div
                onPointerDown={(e) => e.stopPropagation()}
                className={`
                flex items-center gap-3 bg-white/5 px-4 h-11 rounded-full border border-white/10 transition-colors
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10 hover:border-white/20'}
            `}>
                <Sliders className="w-4 h-4 text-gray-500 flex-shrink-0" />
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={value}
                    disabled={disabled}
                    onChange={(e) => onChange(parseInt(e.target.value))}
                    className="flex-1 w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none focus:ring-0"
                />
            </div>
        </div>
    );
}
