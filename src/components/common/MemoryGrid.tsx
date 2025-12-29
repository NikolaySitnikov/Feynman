import { motion, AnimatePresence } from 'framer-motion';
import { RegisterBox } from './RegisterBox';

interface MemoryGridProps {
    /** Array of values to display */
    data: string[];
    /** Currently selected address (index) */
    selectedAddress?: number | null;
    /** Callback when a cell is selected */
    onSelect?: (address: number) => void;
    /** Layout mode: 'grid' (RAM) or 'linear' (Endianness/Storage) */
    layout?: 'grid' | 'linear';
    /** Columns for grid layout (default responsive) */
    columns?: number;
    /** Last action for animation highlighting */
    lastAction?: { type: 'read' | 'write'; address: number } | null;
    /** Is the memory powered (for RAM) */
    isPowered?: boolean;
    className?: string;
}

export function MemoryGrid({
    data,
    selectedAddress,
    onSelect,
    layout = 'grid',
    lastAction,
    isPowered = true,
    className = ''
}: MemoryGridProps) {

    const gridClass = layout === 'grid'
        ? 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3'
        : 'flex flex-col gap-2';

    return (
        <div className={`${gridClass} ${className}`}>
            <AnimatePresence>
                {data.map((value, index) => {
                    const isSelected = selectedAddress === index;
                    const isActionTarget = lastAction?.address === index;
                    const actionType = lastAction?.type;

                    return (
                        <motion.div
                            key={index}
                            className={`relative group cursor-pointer`}
                            onClick={() => onSelect && onSelect(index)}
                            layout
                        >
                            <RegisterBox
                                name={`0x${index.toString(16).toUpperCase().padStart(2, '0')}`}
                                value={value}
                                active={isSelected}
                                size="md"
                                color={isPowered ? undefined : 'text-gray-600'}
                            />

                            {/* Overlay Animation for Read/Write */}
                            {isPowered && isActionTarget && (
                                <motion.div
                                    key={`${actionType}-${index}`}
                                    className={`absolute inset-0 rounded border-2 pointer-events-none
                                        ${actionType === 'write' ? 'border-blue-500 bg-blue-500/10' : 'border-green-500 bg-green-500/10'}
                                    `}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                />
                            )}
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
}
