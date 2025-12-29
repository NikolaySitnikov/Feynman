import { motion } from 'framer-motion';
import { Power } from 'lucide-react';

interface BitSwitchProps {
    /** The current state of the bit (0 or 1) */
    isOn: boolean;
    /** Callback when the switch is toggled */
    onToggle?: () => void;
    /** Color theme for the active state */
    color?: 'purple' | 'blue' | 'green' | 'red' | 'orange';
    /** Optional label displayed below or inside the switch */
    label?: string;
    /** Size of the switch */
    size?: 'sm' | 'md' | 'lg';
    /** If true, the switch cannot be toggled */
    isReadOnly?: boolean;
    /** Shows the place value (e.g. "128") or index */
    bitWeight?: number | string;
}

export function BitSwitch({
    isOn,
    onToggle,
    color = 'purple',
    label,
    size = 'md',
    isReadOnly = false,
    bitWeight
}: BitSwitchProps) {

    // Color mappings for Tailwind classes
    const colorMap = {
        purple: {
            active: 'from-purple-500 to-purple-700 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.4)]',
            text: 'text-purple-300',
            glow: 'shadow-[0_0_10px_rgba(168,85,247,0.5)]'
        },
        blue: {
            active: 'from-blue-500 to-blue-700 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.4)]',
            text: 'text-blue-300',
            glow: 'shadow-[0_0_10px_rgba(59,130,246,0.5)]'
        },
        green: {
            active: 'from-green-500 to-green-700 border-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)]',
            text: 'text-green-300',
            glow: 'shadow-[0_0_10px_rgba(34,197,94,0.5)]'
        },
        red: {
            active: 'from-red-500 to-red-700 border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.4)]',
            text: 'text-red-300',
            glow: 'shadow-[0_0_10px_rgba(239,68,68,0.5)]'
        },
        orange: {
            active: 'from-orange-500 to-orange-700 border-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.4)]',
            text: 'text-orange-300',
            glow: 'shadow-[0_0_10px_rgba(249,115,22,0.5)]'
        }
    };

    const styles = colorMap[color];

    const sizeClasses = {
        sm: 'w-8 h-12 rounded-lg',
        md: 'w-12 h-20 rounded-xl',
        lg: 'w-16 h-28 rounded-2xl'
    };

    const iconSizes = {
        sm: 'w-3 h-3',
        md: 'w-5 h-5',
        lg: 'w-6 h-6'
    };

    return (
        <div className="flex flex-col items-center gap-2">
            {/* Top Label (Bit Weight/Index) */}
            {bitWeight !== undefined && (
                <span className={`font-mono text-xs font-bold transition-colors ${isOn ? styles.text : 'text-gray-600'}`}>
                    {bitWeight}
                </span>
            )}

            <motion.button
                layout
                whileHover={!isReadOnly ? { scale: 1.05 } : {}}
                whileTap={!isReadOnly ? { scale: 0.95 } : {}}
                onClick={!isReadOnly ? onToggle : undefined}
                className={`
                    relative flex flex-col items-center justify-between p-2 border transition-all duration-300 overflow-hidden
                    ${sizeClasses[size]}
                    ${isOn
                        ? `bg-gradient-to-b ${styles.active}`
                        : 'bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700 shadow-lg hover:border-gray-600'
                    }
                    ${isReadOnly ? 'cursor-default' : 'cursor-pointer'}
                `}
            >
                {/* LED Indicator */}
                <div className={`
                    rounded-full transition-all duration-300
                    ${size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'}
                    ${isOn ? 'bg-white shadow-[0_0_8px_white]' : 'bg-black/50'}
                `} />

                {/* Icon */}
                <div className="z-10 mt-auto mb-auto">
                    <Power className={`
                        transition-colors duration-300
                        ${iconSizes[size]}
                        ${isOn ? 'text-white' : 'text-gray-600'}
                    `} />
                </div>

                {/* Binary Value (0/1) Display inside */}
                <span className={`
                    font-mono font-bold transition-colors duration-300
                    ${size === 'sm' ? 'text-[10px]' : 'text-xs'}
                    ${isOn ? 'text-white/80' : 'text-gray-600'}
                `}>
                    {isOn ? '1' : '0'}
                </span>

                {/* Inner Glow Effect */}
                {isOn && (
                    <motion.div
                        layoutId={`glow-${color}`}
                        className={`absolute inset-0 bg-${color}-500/20`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    />
                )}
            </motion.button>

            {/* Bottom Label */}
            {label && (
                <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
                    {label}
                </span>
            )}
        </div>
    );
}
