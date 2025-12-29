import { useState } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { MemoryGrid } from '../components/common/MemoryGrid';
import { Zap, Database, Search, Pencil } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export function RAM() {
    const [memory, setMemory] = useState<string[]>(Array(16).fill("00")); // Increased to 16 for better grid look
    const [selectedAddress, setSelectedAddress] = useState<number | null>(null);
    const [isPowered, setIsPowered] = useState(true);
    const [lastAction, setLastAction] = useState<{ type: 'read' | 'write' | 'reset', address?: number, value?: string } | null>(null);
    const [inputValue, setInputValue] = useState("");

    const togglePower = () => {
        setIsPowered(!isPowered);
        if (isPowered) {
            // Turning off
            setMemory(Array(16).fill("00"));
            setSelectedAddress(null);
            setLastAction({ type: 'reset' });
            setInputValue("");
        } else {
            // Turning on - maybe randomize some "garbage" data? Or clean state.
            // Real RAM has random garbage, but for education clean 00 is less confusing.
            setMemory(Array(16).fill("00"));
        }
    };

    const handleAddressSelect = (idx: number) => {
        if (!isPowered) return;
        setSelectedAddress(idx);
        setInputValue("");
    };

    const writeMemory = (address: number, value: string) => {
        if (!isPowered) return;
        const newMem = [...memory];
        // Ensure hex format
        const hexVal = value.replace(/[^0-9A-Fa-f]/g, '0').slice(0, 2).toUpperCase().padStart(2, '0');
        newMem[address] = hexVal;
        setMemory(newMem);
        setLastAction({ type: 'write', address, value: hexVal });
        setInputValue(hexVal);

        // Clear action after delay
        setTimeout(() => setLastAction(null), 1000);
    };

    const readMemory = (address: number) => {
        if (!isPowered) return;
        setLastAction({ type: 'read', address, value: memory[address] });
        setTimeout(() => setLastAction(null), 1000);
    };

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                <span className="text-white font-bold">RAM (Random Access Memory)</span> is the computer's high-speed "working memory".
                It stores data for currently running programs but forgets everything when power is cut.
            </p>

            <div className="grid grid-cols-1 gap-4">
                <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-xl">
                    <h4 className="font-bold text-purple-300 mb-2 flex items-center gap-2">
                        <Database className="w-4 h-4" /> Random Access
                    </h4>
                    <p className="text-sm text-gray-400">
                        Like a wall of numbered mailboxes. You can access any address instantly (e.g., jump from 0x00 to 0x0F) without scanning through everything else.
                    </p>
                </div>

                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl">
                    <h4 className="font-bold text-red-300 mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4" /> Volatility
                    </h4>
                    <p className="text-sm text-gray-400">
                        RAM requires continuous power. If you turn it off, all data vanishes instantly. This is why you must "Save" files to the hard drive.
                    </p>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-6 max-w-4xl mx-auto w-full">
            {/* Control Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between bg-black/20 p-4 rounded-2xl border border-white/5 gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={togglePower}
                        className={`
                            flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg
                            ${isPowered
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30 shadow-green-900/20'
                                : 'bg-red-500/20 text-red-400 border border-red-500/30 shadow-red-900/20 animate-pulse'
                            }
                        `}
                    >
                        <Zap className={`w-5 h-5 ${isPowered ? 'fill-current' : ''}`} />
                        {isPowered ? 'SYSTEM ON' : 'SYSTEM OFF'}
                    </button>
                    {!isPowered && <span className="text-xs text-red-400 font-bold uppercase tracking-wider">Memory Cleared</span>}
                </div>

                {/* Status Readout */}
                <AnimatePresence mode="wait">
                    {lastAction && isPowered && (
                        <motion.div
                            key={lastAction.type + lastAction.address}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-lg border border-white/10"
                        >
                            {lastAction.type === 'write' ? (
                                <>
                                    <div className="bg-blue-500/20 p-1.5 rounded"><Pencil className="w-4 h-4 text-blue-400" /></div>
                                    <span className="text-gray-400 text-sm">Wrote <span className="text-white font-bold font-mono">{lastAction.value}</span> to <span className="text-purple-400 font-mono">0x{lastAction.address?.toString(16).toUpperCase().padStart(2, '0')}</span></span>
                                </>
                            ) : (
                                <>
                                    <div className="bg-green-500/20 p-1.5 rounded"><Search className="w-4 h-4 text-green-400" /></div>
                                    <span className="text-gray-400 text-sm">Read <span className="text-white font-bold font-mono">{lastAction.value}</span> from <span className="text-purple-400 font-mono">0x{lastAction.address?.toString(16).toUpperCase().padStart(2, '0')}</span></span>
                                </>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Memory Grid */}
            <div className="bg-black/20 rounded-2xl border border-white/5 p-4 flex-1 min-h-[400px]">
                <MemoryGrid
                    data={memory}
                    selectedAddress={selectedAddress}
                    onSelect={handleAddressSelect}
                    isPowered={isPowered}
                    lastAction={lastAction && lastAction.type !== 'reset' ? { type: lastAction.type as 'read' | 'write', address: lastAction.address! } : null}
                    className="h-full content-start"
                />
            </div>

            {/* Editor Panel */}
            <AnimatePresence>
                {selectedAddress !== null && isPowered && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-gradient-to-r from-gray-900 to-black border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row gap-6 items-center justify-between shadow-xl">
                            <div className="flex items-center gap-4">
                                <div className="text-left">
                                    <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Selected Address</div>
                                    <div className="text-2xl font-mono font-bold text-purple-400">0x{selectedAddress.toString(16).toUpperCase().padStart(2, '0')}</div>
                                </div>
                                <div className="h-8 w-px bg-white/10" />
                                <div className="text-left">
                                    <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Current Value</div>
                                    <div className="text-2xl font-mono font-bold text-white">{memory[selectedAddress]}</div>
                                </div>
                            </div>

                            <div className="flex gap-3 items-center w-full sm:w-auto">
                                <button
                                    onClick={() => readMemory(selectedAddress)}
                                    className="flex-1 sm:flex-none px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center gap-2 text-sm text-green-400 border border-white/5 transition-colors font-medium"
                                >
                                    <Search className="w-4 h-4" /> Read
                                </button>

                                <div className="flex items-center gap-2 bg-blue-500/10 rounded-lg border border-blue-500/20 p-1 pl-3">
                                    <input
                                        type="text"
                                        maxLength={2}
                                        value={inputValue}
                                        autoFocus
                                        onChange={(e) => setInputValue(e.target.value)}
                                        className="bg-transparent border-none w-12 text-center text-lg font-mono font-bold text-white focus:outline-none focus:ring-0 placeholder-blue-500/30 uppercase"
                                        placeholder={memory[selectedAddress]}
                                    />
                                    <button
                                        onClick={() => {
                                            if (!inputValue) return;
                                            writeMemory(selectedAddress, inputValue);
                                        }}
                                        className="px-4 py-2 rounded-md flex items-center gap-2 text-xs font-bold transition-all bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                                    >
                                        <Pencil className="w-3 h-3" /> Write
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );

    return (
        <ConceptContainer
            title="RAM"
            hierarchy={["Core Concepts", "Computer Architecture"]}
            explanation={explanation}
            visualization={visualization}
            onReset={() => {
                setMemory(Array(16).fill("00"));
                setIsPowered(true);
                setSelectedAddress(null);
            }}
            prevConcept={{ id: 'cpu', label: 'The CPU' }}
            nextConcept={null} // End of Batch 4? Or link to next if any.
            experiments={[
                "Select any 'mailbox' (address) in the grid.",
                "Write a Hex value (like FF or 42) into it.",
                "Turn the SYSTEM OFF. Watch everything disappear.",
                "Turn it back ON. Notice the data is gone forever (Volatile Memory)."
            ]}
        />
    );
}
