import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon: LucideIcon;
    label?: string;
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

export function IconButton({
    icon: Icon,
    label,
    variant = 'secondary',
    size = 'md',
    className = '',
    disabled,
    ...props
}: IconButtonProps) {

    const variants = {
        primary: "bg-purple-600 hover:bg-purple-500 text-white shadow-lg hover:shadow-purple-500/25 border-transparent",
        secondary: "bg-white/5 hover:bg-white/10 text-gray-300 border-white/10 hover:border-white/20",
        ghost: "bg-transparent hover:bg-white/5 text-gray-400 hover:text-white border-transparent",
        danger: "bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/20 hover:border-red-500/30"
    };

    const sizes = {
        sm: "p-1.5 text-xs gap-1.5",
        md: "p-2.5 text-sm gap-2",
        lg: "p-3.5 text-base gap-3"
    };

    const iconSizes = {
        sm: "w-3.5 h-3.5",
        md: "w-4 h-4",
        lg: "w-5 h-5"
    };

    return (
        <button
            disabled={disabled}
            className={`
                flex items-center justify-center rounded-lg font-medium transition-all duration-200 border
                disabled:opacity-50 disabled:cursor-not-allowed
                active:scale-95
                ${variants[variant]}
                ${sizes[size]}
                ${className}
            `}
            {...props}
        >
            <Icon className={`${iconSizes[size]} ${label ? '' : ''}`} />
            {label && <span>{label}</span>}
        </button>
    );
}

