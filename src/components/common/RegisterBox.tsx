import { DataLabel } from './DataLabel';
import { StatusIndicator } from './StatusIndicator';

interface RegisterBoxProps {
    /** Register name (e.g. "AX", "PC") */
    name: string;
    /** Value to display */
    value: string | number;
    /** Highlights the border and text to indicate activity */
    active?: boolean;
    /** Optional detailed description tooltip/subtext */
    description?: string;
    /** Color theme for the value */
    color?: string; // e.g., "text-purple-300"
    /** Size variant */
    size?: 'sm' | 'md';
}

export function RegisterBox({
    name,
    value,
    active = false,
    description,
    color = "text-purple-300",
    size = 'md'
}: RegisterBoxProps) {

    return (
        <div className={`
            bg-black/40 rounded border flex items-center justify-between transition-all duration-300
            ${size === 'sm' ? 'p-1.5' : 'p-2'}
            ${active
                ? 'border-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.2)] bg-yellow-500/5'
                : 'border-gray-700 hover:border-gray-600'
            }
        `}>
            {/* Left Tag */}
            <div className="flex items-center gap-2 border-r border-white/5 pr-3 mr-3">
                <DataLabel variant="label" className={active ? 'text-yellow-500' : 'text-gray-500'}>
                    {name}
                </DataLabel>
                {active && <StatusIndicator status="active" size="sm" pulse />}
            </div>

            {/* Value */}
            <span className={`
                font-mono font-bold transition-colors duration-200
                ${size === 'sm' ? 'text-sm' : 'text-lg'}
                ${active ? 'text-yellow-300' : color}
            `}>
                {value}
            </span>
        </div>
    );
}
