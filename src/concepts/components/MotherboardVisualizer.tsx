import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, MemoryStick, HardDrive, Zap, Activity, Settings, Maximize } from 'lucide-react';

interface ComponentInfo {
    id: string;
    name: string;
    icon: React.ElementType;
    description: string;
    role: string;
    color: string;
}

const COMPONENTS: ComponentInfo[] = [
    {
        id: 'cpu_socket',
        name: 'CPU Socket',
        icon: Cpu,
        description: "The home for the processor. Thousands of pins connect the 'brain' to the rest of the system.",
        role: "Central Processing",
        color: "text-blue-400"
    },
    {
        id: 'ram_slots',
        name: 'RAM Slots (DIMM)',
        icon: MemoryStick,
        description: "High-speed channels connecting short-term memory directly to the CPU.",
        role: "Memory Access",
        color: "text-green-400"
    },
    {
        id: 'pcie_slots',
        name: 'PCIe Slots',
        icon: Maximize,
        description: "Expansion lanes for high-speed devices like Graphics Cards (GPU), Sound Cards, or Network Cards.",
        role: "Expansion",
        color: "text-purple-400"
    },
    {
        id: 'chipset',
        name: 'Chipset (PCH)',
        icon: Activity,
        description: "The traffic controller for slower devices (USB, SATA, Audio) connecting them to the CPU.",
        role: "I/O Management",
        color: "text-amber-400"
    },
    {
        id: 'vrm',
        name: 'VRMs (Power)',
        icon: Zap,
        description: "Voltage Regulator Modules. They clean and step down power from the PSU to exactly what the CPU needs.",
        role: "Power Delivery",
        color: "text-red-400"
    },
    {
        id: 'sata_ports',
        name: 'SATA/Storage',
        icon: HardDrive,
        description: "Connectors for permanent storage drives (HDD, SSD). Slower than RAM but holds data forever.",
        role: "Storage",
        color: "text-cyan-400"
    }
];

export default function MotherboardVisualizer() {
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [isBooting, setIsBooting] = useState(false);
    const [bootId, setBootId] = useState<string | null>(null);

    // Simulation of a boot sequence
    useEffect(() => {
        if (isBooting) {
            // Clear manual selection when booting starts
            setSelectedId(null);

            const steps = ['vrm', 'cpu_socket', 'ram_slots', 'chipset', 'pcie_slots', 'sata_ports'];
            let currentStep = 0;

            const interval = setInterval(() => {
                if (currentStep >= steps.length) {
                    setIsBooting(false);
                    setBootId(null);
                    clearInterval(interval);
                    return;
                }
                setBootId(steps[currentStep]);
                currentStep++;
            }, 1200);

            return () => clearInterval(interval);
        }
    }, [isBooting]);

    // Priority: Boot -> Selected -> Hovered
    const displayId = bootId || selectedId || hoveredId;
    const activeComponent = COMPONENTS.find(c => c.id === displayId);

    const handleBackgroundPointerDown = () => {
        setSelectedId(null);
    };

    return (
        <div
            className="w-full h-full flex flex-col bg-slate-950 p-6 rounded-xl overflow-hidden relative"
            onPointerDown={handleBackgroundPointerDown}
        >
            {/* Header / Controls */}
            <div className="flex justify-between items-center mb-6 z-10 pointer-events-none">
                <div className="pointer-events-auto">
                    <h2 className="text-2xl font-bold text-white mb-1">Motherboard Explorer</h2>
                    <p className="text-slate-400 text-sm">Hover or click components to inspect. Click 'Boot' to see the flow.</p>
                </div>
                <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                        e.stopPropagation();
                        if (!isBooting) {
                            setBootId(null);
                            setIsBooting(true);
                        }
                    }}
                    disabled={isBooting}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all pointer-events-auto ${isBooting
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:scale-105 text-white shadow-lg shadow-blue-500/25'
                        }`}
                >
                    <Zap className={`w-4 h-4 ${isBooting ? 'animate-none' : 'fill-current'}`} />
                    {isBooting ? 'Booting System...' : 'Power On (Boot)'}
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 flex-1 relative pointer-events-auto">
                {/* Main Board Visualization */}
                <div
                    className="flex-1 relative min-h-[400px] lg:min-h-auto bg-slate-900/50 rounded-2xl border border-white/5 p-8 flex items-center justify-center cursor-pointer"
                    onPointerDown={handleBackgroundPointerDown}
                >
                    {/* PCB Background */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />

                    <div
                        className="relative w-full max-w-lg aspect-[4/5] bg-slate-900 border-4 border-slate-700 rounded-lg shadow-2xl p-4 grid grid-cols-6 grid-rows-6 gap-2"
                        onPointerDown={handleBackgroundPointerDown}
                    >

                        {/* PCB Traces (SVG Overlay) */}
                        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none stroke-current text-blue-500">
                            <path d="M 50% 30% L 50% 50% L 80% 50%" fill="none" strokeWidth="2" />
                            <path d="M 50% 30% L 30% 30%" fill="none" strokeWidth="2" />
                            <path d="M 50% 60% L 50% 80%" fill="none" strokeWidth="2" />
                        </svg>

                        {/* Components */}
                        <ComponentZone
                            id="vrm"
                            label="VRM"
                            className="col-span-2 row-span-2 bg-red-900/20 border-red-500/30"
                            activeId={displayId}
                            selectedId={selectedId}
                            onHover={setHoveredId}
                            onSelect={setSelectedId}
                            isBooting={isBooting}
                        />

                        <ComponentZone
                            id="cpu_socket"
                            label="CPU"
                            className="col-span-2 row-span-2 bg-blue-900/20 border-blue-500/30"
                            activeId={displayId}
                            selectedId={selectedId}
                            onHover={setHoveredId}
                            onSelect={setSelectedId}
                            isBooting={isBooting}
                        />

                        <ComponentZone
                            id="ram_slots"
                            label="DDR DIMM"
                            className="col-span-2 row-span-3 bg-green-900/20 border-green-500/30 flex-col"
                            activeId={displayId}
                            selectedId={selectedId}
                            onHover={setHoveredId}
                            onSelect={setSelectedId}
                            isBooting={isBooting}
                        />

                        <ComponentZone
                            id="chipset"
                            label="Chipset"
                            className="col-span-2 row-span-1 col-start-5 row-start-5 bg-amber-900/20 border-amber-500/30"
                            activeId={displayId}
                            selectedId={selectedId}
                            onHover={setHoveredId}
                            onSelect={setSelectedId}
                            isBooting={isBooting}
                        />

                        <ComponentZone
                            id="pcie_slots"
                            label="PCIe x16"
                            className="col-span-4 row-span-2 row-start-4 bg-purple-900/20 border-purple-500/30"
                            activeId={displayId}
                            selectedId={selectedId}
                            onHover={setHoveredId}
                            onSelect={setSelectedId}
                            isBooting={isBooting}
                        />

                        <ComponentZone
                            id="sata_ports"
                            label="SATA"
                            className="col-span-2 row-span-1 col-start-5 row-start-6 bg-cyan-900/20 border-cyan-500/30"
                            activeId={displayId}
                            selectedId={selectedId}
                            onHover={setHoveredId}
                            onSelect={setSelectedId}
                            isBooting={isBooting}
                        />

                    </div>
                </div>

                {/* Info Panel */}
                <div
                    className="lg:w-80 w-full shrink-0"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                >
                    <AnimatePresence mode="wait">
                        {activeComponent ? (
                            <motion.div
                                key={activeComponent.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 h-full"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`p-3 rounded-lg bg-white/5 ${activeComponent.color}`}>
                                        <activeComponent.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{activeComponent.name}</h3>
                                        <span className={`text-xs font-mono uppercase tracking-wider ${activeComponent.color}`}>
                                            {activeComponent.role}
                                        </span>
                                    </div>
                                </div>

                                <p className="text-slate-300 leading-relaxed mb-6">
                                    {activeComponent.description}
                                </p>

                                <div className="bg-black/30 rounded-lg p-4 border border-white/5">
                                    <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                                        <Activity className="w-4 h-4 text-slate-400" />
                                        Signal Status
                                    </h4>
                                    <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                                        <div className={`w-2 h-2 rounded-full ${isBooting && displayId === activeComponent.id ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`} />
                                        {isBooting && displayId === activeComponent.id ? 'ACTIVE TRANSMISSION' : 'IDLE / READY'}
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="bg-slate-900/40 border border-dashed border-white/10 rounded-xl p-6 h-full flex flex-col items-center justify-center text-center"
                            >
                                <Settings className="w-12 h-12 text-slate-700 mb-4" />
                                <h3 className="text-lg font-medium text-slate-400 mb-2">System Ready</h3>
                                <p className="text-slate-500 text-sm">
                                    Hover over any component on the motherboard to inspect its function, or press Power On to simulate a boot sequence.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

function ComponentZone({
    id,
    label,
    className,
    activeId,
    selectedId,
    onHover,
    onSelect,
    isBooting
}: {
    id: string,
    label: string,
    className: string,
    activeId: string | null,
    selectedId: string | null,
    onHover: (id: string | null) => void,
    onSelect: (id: string | null) => void,
    isBooting: boolean
}) {
    const isActive = activeId === id;
    const isSelected = selectedId === id;

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent background click from clearing selection
        if (!isBooting) {
            onSelect(isSelected ? null : id); // Toggle off if already selected
        }
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onMouseEnter={() => !isBooting && onHover(id)}
            onMouseLeave={() => !isBooting && onHover(null)}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={handleClick}
            className={`relative rounded-lg border-2 transition-all flex items-center justify-center group outline-none focus:ring-2 focus:ring-blue-500/50 ${className} ${isActive
                ? 'border-white bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.1)] z-10'
                : 'border-white/10 opacity-70 hover:opacity-100 hover:border-white/30'
                } ${isSelected ? 'ring-2 ring-blue-500 border-blue-400' : ''}`}
        >
            <span className={`font-mono text-xs font-bold tracking-widest uppercase transition-colors ${isActive ? 'text-white' : 'text-white/40 group-hover:text-white/70'
                }`}>
                {label}
            </span>

            {/* Active Glow Effect */}
            {isActive && (
                <motion.div
                    layoutId="activeGlow"
                    className="absolute inset-0 bg-white/5 rounded-lg -z-10"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
            )}
        </motion.button>
    );
}
