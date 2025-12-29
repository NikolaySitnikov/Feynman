import type { LucideIcon } from 'lucide-react';

interface FlagItemProps {
    /** Unique ID or Bit Index */
    id: number;
    /** Display Label */
    label: string;
    /** Icon to display */
    icon: LucideIcon;
    /** Current state */
    isActive: boolean;
    /** Color theme */
    color: string; // "blue", "green", etc.
    /** Callback for toggle */
    onToggle?: (id: number) => void;
    /** If interaction is disabled */
    disabled?: boolean;
}

export function FlagItem({
    id,
    label,
    icon: Icon,
    isActive,
    color,
    onToggle,
    disabled = false
}: FlagItemProps) {

    // Explicit color map for Tailwind string interpolation safety
    const colors: Record<string, { active: string; text: string; icon: string }> = {
        blue: { active: 'bg-blue-500/20 border-blue-500/50', text: 'text-blue-300', icon: 'text-blue-400' },
        green: { active: 'bg-green-500/20 border-green-500/50', text: 'text-green-300', icon: 'text-green-400' },
        yellow: { active: 'bg-yellow-500/20 border-yellow-500/50', text: 'text-yellow-300', icon: 'text-yellow-400' },
        red: { active: 'bg-red-500/20 border-red-500/50', text: 'text-red-300', icon: 'text-red-400' },
        purple: { active: 'bg-purple-500/20 border-purple-500/50', text: 'text-purple-300', icon: 'text-purple-400' },
        indigo: { active: 'bg-indigo-500/20 border-indigo-500/50', text: 'text-indigo-300', icon: 'text-indigo-400' },
        cyan: { active: 'bg-cyan-500/20 border-cyan-500/50', text: 'text-cyan-300', icon: 'text-cyan-400' },
        orange: { active: 'bg-orange-500/20 border-orange-500/50', text: 'text-orange-300', icon: 'text-orange-400' }
    };

    const style = colors[color] || colors.blue;

    return (
        <button
            onClick={() => onToggle && onToggle(id)}
            disabled={disabled}
            className={`
                flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all relative overflow-hidden group
                ${isActive
                    ? `${style.active} ${style.text}`
                    : 'bg-white/5 border-white/5 text-gray-600 grayscale hover:grayscale-0'
                }
                ${!disabled ? 'cursor-pointer hover:bg-white/10' : 'cursor-default opacity-80'}
            `}
        >
            <Icon className={`w-5 h-5 ${isActive ? style.icon : 'opacity-50'}`} />

            <span className="text-[10px] font-bold tracking-wider">{label}</span>

            {/* Bit indicator */}
            <span className="absolute top-1 right-1 text-[9px] font-mono opacity-30">{id}</span>

            {/* Active Glow */}
            {isActive && (
                <div className={`absolute inset-0 bg-${color}-500/5 pointer-events-none`} />
            )}
        </button>
    );
}
