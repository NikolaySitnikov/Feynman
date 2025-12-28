import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';
import { Zap, Database, Search, Pencil } from 'lucide-react';

export function RAM({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    const [memory, setMemory] = useState<string[]>(Array(8).fill("00"));
    const [selectedAddress, setSelectedAddress] = useState<number | null>(null);
    const [isPowered, setIsPowered] = useState(true);
    const [lastAction, setLastAction] = useState<{ type: 'read' | 'write' | 'reset', address?: number, value?: string } | null>(null);
    const [inputValue, setInputValue] = useState("");

    const togglePower = () => {
        setIsPowered(!isPowered);
        if (isPowered) {
            // Turning off
            setMemory(Array(8).fill("00"));
            setSelectedAddress(null);
            setLastAction({ type: 'reset' });
            setInputValue("");
        }
    };

    const handleAddressSelect = (idx: number) => {
        if (!isPowered) return;
        setSelectedAddress(idx);
        setInputValue(""); // Clear input so user can type immediately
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
            <p>
                Imagine you are working on a math problem. You have a scrap of paper where you scribble down numbers, cross them out, and write new ones quickly.
                That piece of paper is your <strong>RAM (Random Access Memory)</strong>.
            </p>
            <p>
                RAM is the computer's "working memory." It's incredibly fast, but temporary.
                It holds the data your programs are using <em>write now</em>.
            </p>
            <div className="bg-purple-500/10 border-l-4 border-purple-500 p-4 rounded-r-lg">
                <h4 className="text-purple-300 font-bold mb-2 flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    The Wall of Mailboxes
                </h4>
                <p className="text-sm">
                    Think of RAM as a giant wall of numbered mailboxes (addresses).
                    If you know the mailbox number, you can instantly grab what's inside or put something new in.
                    You don't have to start at #1 and walk down the row. You can jump straight to #100.
                    That's why it's called <strong>Random Access</strong>.
                </p>
            </div>
            <div className="bg-red-500/10 border-l-4 border-red-500 p-4 rounded-r-lg">
                <h4 className="text-red-300 font-bold mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Volatile Memory
                </h4>
                <p className="text-sm">
                    But there's a catch: RAM needs electricity to remember.
                    Turn off the power, and <span className="italic">poof</span>—the mailboxes empty out instantly.
                    It's volatile. That's why you need a Hard Drive (storage) to save things permanently.
                </p>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col h-full gap-6">
            {/* Control Bar */}
            <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="flex items-center gap-4">
                    <button
                        onClick={togglePower}
                        className={`
                            flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-all
                            ${isPowered
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                : 'bg-red-500/20 text-red-400 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                            }
                        `}
                    >
                        <Zap className={`w-4 h-4 ${isPowered ? 'fill-current' : ''}`} />
                        {isPowered ? 'POWER ON' : 'POWER OFF'}
                    </button>
                    {!isPowered && <span className="text-xs text-red-400 animate-pulse">Memory Cleared!</span>}
                </div>

                {lastAction && isPowered && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-sm font-mono"
                    >
                        {lastAction.type === 'write' && (
                            <>
                                <Pencil className="w-4 h-4 text-blue-400" />
                                <span className="text-gray-400">Wrote</span>
                                <span className="text-white font-bold">{lastAction.value}</span>
                                <span className="text-gray-400">to</span>
                                <span className="text-purple-400">0x0{lastAction.address}</span>
                            </>
                        )}
                        {lastAction.type === 'read' && (
                            <>
                                <Search className="w-4 h-4 text-green-400" />
                                <span className="text-gray-400">Read</span>
                                <span className="text-white font-bold">{lastAction.value}</span>
                                <span className="text-gray-400">from</span>
                                <span className="text-purple-400">0x0{lastAction.address}</span>
                            </>
                        )}
                    </motion.div>
                )}
            </div>

            {/* Memory Grid */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-y-auto min-h-[300px] p-2">
                {memory.map((val, idx) => (
                    <MemoryCell
                        key={idx}
                        address={idx}
                        value={val}
                        isSelected={selectedAddress === idx}
                        isPowered={isPowered}
                        lastAction={lastAction?.address === idx ? lastAction.type : null}
                        onClick={() => handleAddressSelect(idx)}
                        onSimpleWrite={() => {
                            // Quick write demo for simple interaction
                            const randomHex = Math.floor(Math.random() * 255).toString(16).toUpperCase().padStart(2, '0');
                            writeMemory(idx, randomHex);
                        }}
                    />
                ))}
            </div>

            {/* Editor Panel (Only shows when an address is selected) */}
            <AnimatePresence>
                {selectedAddress !== null && isPowered && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-black/40 border-t border-white/10 p-4 flex gap-4 items-center">
                            <span className="text-gray-400 text-sm">Target: <span className="text-purple-400 font-mono">0x0{selectedAddress}</span></span>
                            <div className="h-8 w-px bg-white/10" />
                            <div className="flex gap-2 items-center">
                                <button
                                    onClick={() => readMemory(selectedAddress)}
                                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded flex items-center gap-2 text-sm text-green-400 border border-white/5 transition-colors"
                                >
                                    <Search className="w-3 h-3" /> Read
                                </button>

                                <div className="flex items-center gap-2 bg-blue-500/10 rounded border border-blue-500/20 p-1 ml-2">
                                    <input
                                        type="text"
                                        maxLength={2}
                                        value={inputValue}
                                        autoFocus
                                        onChange={(e) => setInputValue(e.target.value)}
                                        className="bg-transparent border-none w-12 text-center text-sm font-mono text-white focus:outline-none focus:ring-0 placeholder-blue-500/30"
                                        placeholder={memory[selectedAddress]}
                                    />
                                    <button
                                        onClick={() => {
                                            if (!inputValue) return; // Don't write if empty
                                            writeMemory(selectedAddress, inputValue);
                                        }}
                                        className="px-4 py-1.5 rounded-lg flex items-center gap-2 text-xs font-bold transition-all bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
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
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.2 Computer Architecture"]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => {
                setMemory(Array(8).fill("00"));
                setIsPowered(true);
                setSelectedAddress(null);
            }}
            experiments={[
                "Write specific numbers into different 'mailboxes' (addresses).",
                "Try to remember which address holds which number, then Read them back to check.",
                "Turn the Power OFF. See what happens? That is why you lose unsaved work when the plug is pulled."
            ]}
        />
    );
}

function MemoryCell({ address, value, isSelected, isPowered, lastAction, onClick, onSimpleWrite }: any) {
    return (
        <motion.div
            layout
            onClick={onClick}
            className={`
                relative p-4 rounded-xl border-2 transition-all cursor-pointer group
                ${!isPowered ? 'border-gray-800 bg-gray-900/50 opacity-50 grayscale' :
                    isSelected ? 'border-purple-500 bg-purple-500/10 shadow-[0_0_20px_rgba(168,85,247,0.2)]' :
                        'border-white/5 bg-white/5 hover:border-white/20 hover:bg-white/10'}
            `}
        >
            <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono text-gray-500">ADDR</span>
                <span className={`text-xs font-mono ${isSelected ? 'text-purple-300' : 'text-purple-500/50'}`}>0x0{address}</span>
            </div>

            <div className="flex items-center justify-center h-12">
                <span className={`text-2xl font-mono font-bold ${isPowered ? 'text-white' : 'text-gray-600'}`}>
                    {value}
                </span>
            </div>

            {/* Hover Action (Quick Write) */}
            {isPowered && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onSimpleWrite();
                    }}
                    className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-blue-500/20 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-500/30"
                    title="Quick Random Write"
                >
                    <Pencil className="w-3 h-3" />
                </button>
            )}

            {/* Animation Overlays */}
            {lastAction === 'write' && (
                <motion.div
                    layoutId="write-flash"
                    className="absolute inset-0 bg-blue-500/20 rounded-xl"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                />
            )}
            {lastAction === 'read' && (
                <motion.div
                    layoutId="read-flash"
                    className="absolute inset-0 bg-green-500/20 rounded-xl"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                />
            )}
        </motion.div>
    );
}
