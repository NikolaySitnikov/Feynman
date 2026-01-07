import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Database, Cpu, ArrowRight, Play } from 'lucide-react';
import { RegisterBox } from '../../components/common/RegisterBox';

export function RegistersVisualizer() {
    const [registers, setRegisters] = useState<{ [key: string]: number | null }>({
        AX: null,
        BX: null,
        CX: null,
        DX: null
    });
    const [ram, setRam] = useState<number[]>(Array(8).fill(0).map((_, i) => (i + 1) * 10)); // 10, 20, 30...

    // Selection State
    const [selectedRamIndex, setSelectedRamIndex] = useState<number | null>(null);
    const [selectedRegister, setSelectedRegister] = useState<string | null>(null);
    const [activeOperation, setActiveOperation] = useState<'idle' | 'fetching' | 'executing' | 'computed'>('idle');
    const [message, setMessage] = useState("Step 1: Click a value in RAM (Pantry) to pick it up.");
    const [travelingData, setTravelingData] = useState<{ value: number, from: string, to: string } | null>(null);
    const [aluResult, setAluResult] = useState<number | null>(null);

    const handleRamClick = (index: number) => {
        if (activeOperation !== 'idle') return;

        setSelectedRamIndex(index);
        setMessage(`You picked up value ${ram[index]}. Now click a Register (AX, BX...) to place it on the cutting board.`);
        setSelectedRegister(null); // Reset dest selection
    };

    const handleRegisterClick = (regName: string) => {
        if (activeOperation !== 'idle') return;

        // If we have a source RAM selected, this is a FETCH
        if (selectedRamIndex !== null) {
            startFetch(selectedRamIndex, regName);
        } else {
            // Just selecting a register for inspection or future use?
            // For now, guide them back to RAM if empty
            if (registers[regName] === null) {
                setMessage("This register is empty. Fetch something from RAM first!");
            } else {
                setMessage(`Register ${regName} holds ${registers[regName]}. Fetch another value to fill the others.`);
            }
        }
    };

    const startFetch = (ramIdx: number, regName: string) => {
        setActiveOperation('fetching');
        const value = ram[ramIdx];
        setMessage("Walking from Pantry (RAM) to Counter (Register)... 🚶");

        setTravelingData({ value, from: `RAM[${ramIdx}]`, to: regName });

        setTimeout(() => {
            setRegisters(prev => ({ ...prev, [regName]: value }));
            setTravelingData(null);
            setSelectedRamIndex(null); // Clear selection
            setActiveOperation('idle');

            // Check if we are ready to compute
            const filledCount = Object.values({ ...registers, [regName]: value }).filter(v => v !== null).length;
            if (filledCount >= 2) {
                setMessage(`Loaded ${regName}! You have enough ingredients. Click 'Compute ADD' to cook!`);
            } else {
                setMessage(`Loaded ${regName}! Now fetch one more value to perform an addition.`);
            }

        }, 1500); // 1.5s travel time
    };

    const handleCompute = () => {
        const valA = registers['AX'];
        const valB = registers['BX'];

        if (valA === null || valB === null) {
            setMessage("You need ingredients in AX and BX to Cook (ADD). Fetch them first!");
            return;
        }

        setActiveOperation('executing');
        setMessage("Computing AX + BX in the ALU... Instant! ⚡");

        // Instant calculation
        setTimeout(() => {
            setAluResult(valA + valB);
            setActiveOperation('computed');
            setMessage(`Result: ${valA} + ${valB} = ${valA + valB}. Stored in Output.`);
        }, 500);
    };

    const handleReset = () => {
        setRegisters({ AX: null, BX: null, CX: null, DX: null });
        setSelectedRamIndex(null);
        setSelectedRegister(null);
        setTravelingData(null);
        setAluResult(null);
        setActiveOperation('idle');
        setMessage("Step 1: Click a value in RAM (Pantry) to pick it up.");
    };

    return (
        <div className="flex flex-col gap-6 p-6 bg-slate-900 rounded-xl border border-slate-800 text-slate-200 font-sans min-h-[500px]">
            {/* Instructions Bar */}
            <div className={`p-4 rounded-lg border text-center transition-colors duration-300 font-medium ${activeOperation === 'fetching'
                    ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-200'
                    : activeOperation === 'computed'
                        ? 'bg-green-500/10 border-green-500/30 text-green-200'
                        : 'bg-blue-500/10 border-blue-500/20 text-blue-200'
                }`}>
                {message}
            </div>

            {/* Main Stage */}
            <div className="relative flex-1 flex gap-4 md:gap-8 items-start">

                {/* RAM (Pantry) */}
                <div className="w-1/3 flex flex-col gap-2">
                    <h3 className="flex items-center gap-2 text-slate-400 font-semibold mb-2">
                        <Database size={16} /> RAM (Pantry)
                    </h3>
                    <div className="grid grid-cols-2 gap-2 bg-slate-950/50 p-2 rounded-lg border border-slate-800">
                        {ram.map((val, idx) => (
                            <button
                                key={idx}
                                disabled={activeOperation === 'fetching'}
                                onClick={() => handleRamClick(idx)}
                                className={`
                                    h-12 rounded border flex items-center justify-center font-mono text-sm transition-all relative group
                                    ${selectedRamIndex === idx
                                        ? 'bg-blue-600 border-blue-400 ring-2 ring-blue-400/50 text-white shadow-lg shadow-blue-500/20'
                                        : 'bg-slate-800 border-slate-700 hover:border-slate-500 text-slate-300'
                                    }
                                `}
                            >
                                <span className="absolute top-0 left-1 text-[8px] opacity-50">0x{idx}</span>
                                {val}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Arrow Connector */}
                <div className="flex flex-col justify-center items-center h-full pt-20 opacity-20">
                    <ArrowRight size={32} />
                    <span className="text-xs mt-1">Bus</span>
                </div>

                {/* Registers (Counter) */}
                <div className="flex-1 flex flex-col gap-2">
                    <h3 className="flex items-center gap-2 text-slate-400 font-semibold mb-2">
                        <Cpu size={16} /> Registers (Counter)
                    </h3>
                    <div className="flex flex-col gap-3 bg-slate-800/20 p-4 rounded-xl border border-slate-700/50 min-h-[200px]">
                        {Object.keys(registers).map((name) => (
                            <div
                                key={name}
                                onClick={() => handleRegisterClick(name)}
                                className={`cursor-pointer transition-all duration-200 rounded
                                    ${selectedRamIndex !== null && activeOperation === 'idle'
                                        ? 'hover:scale-105 hover:ring-2 hover:ring-green-400/50 hover:shadow-lg'
                                        : ''}
                                `}
                            >
                                <RegisterBox
                                    name={name}
                                    value={registers[name] ?? '--'}
                                    active={travelingData?.to === name}
                                    color={registers[name] !== null ? 'text-green-300' : 'text-slate-600'}
                                />
                            </div>
                        ))}
                    </div>

                    {/* ALU Controls */}
                    <div className="mt-4 border-t border-white/5 pt-4">
                        <button
                            onClick={handleCompute}
                            disabled={activeOperation !== 'idle' && activeOperation !== 'computed'}
                            className={`
                                w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all
                                ${activeOperation === 'idle' || activeOperation === 'computed'
                                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg'
                                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
                            `}
                        >
                            <Play size={18} fill="currentColor" />
                            Compute ADD (AX + BX)
                        </button>

                        {/* Result Display */}
                        <AnimatePresence>
                            {aluResult !== null && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 bg-green-500/20 border border-green-500/50 p-3 rounded-lg text-center"
                                >
                                    <div className="text-xs text-green-400 uppercase tracking-widest mb-1">Result</div>
                                    <div className="text-2xl font-mono font-bold text-green-300">{aluResult}</div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Reset Button */}
            <div className="flex justify-end border-t border-slate-800 pt-4">
                <button
                    onClick={handleReset}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-colors"
                >
                    <RotateCcw size={14} />
                    Reset Simulator
                </button>
            </div>

            {/* Animation Layer */}
            <AnimatePresence>
                {travelingData && (
                    <motion.div
                        initial={{ left: '15%', top: '20%', opacity: 0, scale: 0.5 }}
                        animate={{ left: '60%', top: '20%', opacity: 1, scale: 1.2 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="absolute z-50 bg-blue-500 text-white font-bold rounded-lg w-12 h-12 flex items-center justify-center shadow-xl shadow-blue-500/50 border border-blue-400"
                    >
                        {travelingData.value}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
