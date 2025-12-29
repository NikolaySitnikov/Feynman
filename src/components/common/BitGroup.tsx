import { BitSwitch } from './BitSwitch';

interface BitGroupProps {
    /** The bits to display (boolean array) */
    bits: boolean[];
    /** Callback when a bit is toggled */
    onChange?: (index: number) => void;
    /** How to visually group the bits */
    grouping?: 'byte' | 'nibble' | 'none';
    /** Custom labels for specific bits (index -> label) */
    labels?: Record<number, string>;
    /** Color override (can be a single string or array/function) */
    color?: string | ((index: number) => 'purple' | 'blue' | 'green' | 'red' | 'orange');
    /** Custom bit weights to display */
    showWeights?: boolean;
    /** Start index for weight calculation (default 0) */
    weightOffset?: number;
    /** Whether interaction is disabled */
    isReadOnly?: boolean;
    /** Size of the switches */
    size?: 'sm' | 'md' | 'lg';
    className?: string; // Allow custom class for container
}

export function BitGroup({
    bits,
    onChange,
    grouping = 'nibble',
    labels = {},
    color = 'purple',
    showWeights = true,
    weightOffset = 0,
    isReadOnly = false,
    size = 'md',
    className = ''
}: BitGroupProps) {

    // Helper to determine color
    const getColor = (index: number) => {
        if (typeof color === 'function') return color(index);
        return color as 'purple' | 'blue' | 'green' | 'red' | 'orange';
    };

    // Calculate weight: 2^(total - 1 - index)
    const getWeight = (index: number) => {
        return Math.pow(2, bits.length - 1 - index + weightOffset);
    };

    return (
        <div className={`flex flex-wrap justify-center items-end ${className}`}>
            {bits.map((isOn, index) => {
                const isGroupBreak = grouping === 'nibble' && (bits.length - index) % 4 === 0 && index !== 0;

                return (
                    <div key={index} className="flex items-end">
                        {/* Spacer for Nibbles */}
                        {isGroupBreak && <div className="w-4 md:w-6" />}

                        <div className="px-1 md:px-1.5">
                            <BitSwitch
                                isOn={isOn}
                                onToggle={() => onChange && onChange(index)}
                                color={getColor(index)}
                                label={labels[index]}
                                bitWeight={showWeights ? getWeight(index) : undefined}
                                isReadOnly={isReadOnly}
                                size={size}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
