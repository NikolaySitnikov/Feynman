interface StatusIndicatorProps {
    /** The state of the indicator */
    status: 'active' | 'inactive' | 'error' | 'success' | 'warning';
    /** Optional label text */
    label?: string;
    /** Whether to show a pulsing animation */
    pulse?: boolean;
    /** Size of the indicator dot */
    size?: 'sm' | 'md' | 'lg';
    className?: string; // Allow custom classes
}

export function StatusIndicator({
    status,
    label,
    pulse = false,
    size = 'md',
    className = ''
}: StatusIndicatorProps) {

    const colors = {
        active: 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]',
        inactive: 'bg-gray-600',
        error: 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]',
        success: 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]',
        warning: 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]'
    };

    const sizes = {
        sm: 'w-1.5 h-1.5',
        md: 'w-2 h-2',
        lg: 'w-3 h-3'
    };

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <div className={`relative ${sizes[size]}`}>
                <div className={`
                    absolute inset-0 rounded-full transition-all duration-300
                    ${colors[status]}
                    ${pulse ? 'animate-pulse' : ''}
                `} />
                {/* Ping effect for active states */}
                {(status === 'active' || status === 'error' || status === 'warning') && pulse && (
                    <div className={`
                        absolute inset-0 rounded-full animate-ping opacity-75
                        ${colors[status].split(' ')[0]} 
                    `} />
                )}
            </div>
            {label && (
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                    {label}
                </span>
            )}
        </div>
    );
}
