import { useState } from 'react';

const CONTROL_CODES: Record<number, string> = {
    0: 'NUL', 1: 'SOH', 2: 'STX', 3: 'ETX', 4: 'EOT', 5: 'ENQ', 6: 'ACK', 7: 'BEL',
    8: 'BS', 9: 'HT', 10: 'LF', 11: 'VT', 12: 'FF', 13: 'CR', 14: 'SO', 15: 'SI',
    16: 'DLE', 17: 'DC1', 18: 'DC2', 19: 'DC3', 20: 'DC4', 21: 'NAK', 22: 'SYN', 23: 'ETB',
    24: 'CAN', 25: 'EM', 26: 'SUB', 27: 'ESC', 28: 'FS', 29: 'GS', 30: 'RS', 31: 'US',
    127: 'DEL'
};

// Windows-1252 (CP1252) mapping for 128-159 range to replace C1 Controls
const WINDOWS_1252: Record<number, string> = {
    128: '€', 129: '', 130: '‚', 131: 'ƒ', 132: '„', 133: '…', 134: '†', 135: '‡',
    136: 'ˆ', 137: '‰', 138: 'Š', 139: '‹', 140: 'Œ', 141: '', 142: 'Ž', 143: '',
    144: '', 145: '‘', 146: '’', 147: '“', 148: '”', 149: '•', 150: '–', 151: '—',
    152: '˜', 153: '™', 154: 'š', 155: '›', 156: 'œ', 157: '', 158: 'ž', 159: 'Ÿ'
};

export function AsciiTable() {
    const [filter, setFilter] = useState('');

    const rows = Array.from({ length: 256 }, (_, i) => {
        const isControl = (i >= 0 && i <= 31) || i === 127;
        const isExtended = i > 127;

        let displayChar = String.fromCharCode(i);
        if (isControl) displayChar = CONTROL_CODES[i];

        // Handle Windows-1252 range (128-159) where ISO-8859-1 has controls
        if (i >= 128 && i <= 159) {
            displayChar = WINDOWS_1252[i] || ''; // Empty string for unused slots like 129
        }

        // For Extended ASCII, some might be control chars in ISO-8859-1 (128-159), 
        // but often browsers render Windows-1252 or similar. 
        // Let's just display the character as is, but mark description.
        let description = 'Printable';
        if (isControl) description = 'Control';
        if (isExtended) description = 'Extended (Win-1252)';

        const hex = '0x' + i.toString(16).toUpperCase().padStart(2, '0');
        const bin = i.toString(2).padStart(8, '0');

        return { dec: i, hex, bin, char: displayChar, isControl, isExtended, description };
    }).filter(row => {
        if (!filter) return true;
        const search = filter.toLowerCase();
        return (
            row.dec.toString().includes(search) ||
            row.hex.toLowerCase().includes(search) ||
            row.char.toLowerCase().includes(search)
        );
    });

    return (
        <div className="flex flex-col h-[500px] bg-black/20 rounded-lg overflow-hidden border border-white/10">
            {/* Search */}
            <div className="p-4 border-b border-white/5 bg-white/5 backdrop-blur-sm sticky top-0 z-10">
                <input
                    type="text"
                    placeholder="Search Decimal, Hex, or Char..."
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-colors"
                />
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-4 gap-2 px-4 py-3 bg-white/5 text-xs font-mono uppercase tracking-widest text-gray-500 font-bold border-b border-white/5">
                <div>Dec</div>
                <div>Hex</div>
                <div>Char</div>
                <div className="text-right">Binary</div>
            </div>

            {/* Table Body */}
            <div className="flex-1 overflow-y-auto min-h-0 container-scroll">
                <div className="divide-y divide-white/5">
                    {rows.map((row) => (
                        <div
                            key={row.dec}
                            className={`grid grid-cols-4 gap-2 px-4 py-2 text-sm font-mono transition-colors hover:bg-white/5 ${row.isControl ? 'text-gray-500' : (row.isExtended ? 'text-purple-200' : 'text-gray-200')
                                }`}
                        >
                            <div className="opacity-70">{row.dec}</div>
                            <div className="text-blue-400">{row.hex}</div>
                            <div className={row.isControl ? 'text-orange-400/70 text-xs py-0.5' : 'text-white font-bold'}>
                                {row.char}
                            </div>
                            <div className="text-right opacity-50 text-xs py-0.5">{row.bin}</div>
                        </div>
                    ))}
                    {rows.length === 0 && (
                        <div className="p-8 text-center text-gray-500">
                            No characters found matching "{filter}"
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
