import { ChangeEvent } from 'react';
import { DataLabel } from './DataLabel';

interface TextInputProps {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    maxLength?: number;
    fontMono?: boolean;
    className?: string;
}

export function TextInput({
    label,
    value,
    onChange,
    placeholder,
    maxLength,
    fontMono = false,
    uppercase = false,
    className = ''
}: TextInputProps & { uppercase?: boolean }) {

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {label && <DataLabel variant="label">{label}</DataLabel>}
            <input
                type="text"
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                maxLength={maxLength}
                className={`
                    w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2
                    text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50
                    transition-all
                    ${fontMono ? 'font-mono' : 'font-sans'}
                    ${uppercase ? 'uppercase' : ''}
                `}
            />
        </div>
    );
}
