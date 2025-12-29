import { motion } from 'framer-motion';

interface SegmentedControlProps<T extends string> {
    options: { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
    size?: 'sm' | 'md';
}

export function SegmentedControl<T extends string>({
    options,
    value,
    onChange,
    className = '',
    size = 'md'
}: SegmentedControlProps<T>) {

    const sizeClasses = {
        sm: 'py-1 px-3 text-xs',
        md: 'py-2 px-4 text-sm'
    };

    return (
        <div className={`bg-black/20 p-1 rounded-lg flex gap-1 border border-white/5 ${className}`}>
            {options.map((option) => {
                const isSelected = value === option.value;
                return (
                    <button
                        key={option.value}
                        onClick={() => onChange(option.value)}
                        className={`
                            relative z-0 flex-1 rounded-md font-bold tracking-wide transition-colors
                            ${sizeClasses[size]}
                            ${isSelected ? 'text-white' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}
                        `}
                    >
                        {isSelected && (
                            <motion.div
                                layoutId="segmented-pill"
                                className="absolute inset-0 bg-white/10 border border-white/10 rounded-md -z-10 shadow-sm"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}
