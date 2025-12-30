import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Maximize } from 'lucide-react';
import { IconButton } from './IconButton';

interface PannableContainerProps {
    children: React.ReactNode;
    className?: string;
}

export function PannableContainer({ children, className = "" }: PannableContainerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const controlsRef = useRef<HTMLDivElement>(null);

    // Transform State
    const [scale, setScale] = useState(1);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    // Drag/Pinch Internal State
    const isDragging = useRef(false);
    const startPos = useRef({ x: 0, y: 0 });
    const startPan = useRef({ x: 0, y: 0 });
    const startDist = useRef(0);
    const startScale = useRef(1);

    // Track pointers for multi-touch
    const pointers = useRef<Map<number, { x: number, y: number }>>(new Map());

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Utils
        const getDistance = (p1: { x: number, y: number }, p2: { x: number, y: number }) => {
            return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
        };

        const handlePointerDown = (e: PointerEvent) => {
            const target = e.target as HTMLElement;

            // Smart Ignore: Allow interaction with specific UI elements, but drag everywhere else
            // We allow dragging on: div, span, text, svg (unless button), etc.
            // We BLOCK dragging (and allow click) on: button, input, etc.
            const isInteractive = target.closest('button, input, textarea, select, a, [role="button"], [role="slider"], [role="switch"], [role="checkbox"], label');

            // Also respect the explicit controls container
            if (isInteractive || controlsRef.current?.contains(target)) {
                return;
            }

            container.setPointerCapture(e.pointerId);
            pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

            if (pointers.current.size === 1) {
                // Formatting Start Pan
                isDragging.current = true;
                startPos.current = { x: e.clientX, y: e.clientY };
                startPan.current = { ...position };
            } else if (pointers.current.size === 2) {
                // Pinch Start
                const points = Array.from(pointers.current.values());
                startDist.current = getDistance(points[0], points[1]);
                startScale.current = scale;
            }
        };

        const handlePointerMove = (e: PointerEvent) => {
            if (!pointers.current.has(e.pointerId)) return;
            pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

            if (pointers.current.size === 1 && isDragging.current) {
                // Pan
                const dx = e.clientX - startPos.current.x;
                const dy = e.clientY - startPos.current.y;
                setPosition({
                    x: startPan.current.x + dx,
                    y: startPan.current.y + dy
                });
            } else if (pointers.current.size === 2) {
                // Pinch
                const points = Array.from(pointers.current.values());
                const dist = getDistance(points[0], points[1]);

                // Avoid divide by zero or tiny jitter
                if (startDist.current > 0) {
                    const newScale = Math.min(Math.max(startScale.current * (dist / startDist.current), 0.5), 4);
                    setScale(newScale);
                }
            }
        };

        const handlePointerUp = (e: PointerEvent) => {
            if (pointers.current.has(e.pointerId)) {
                container.releasePointerCapture(e.pointerId);
                pointers.current.delete(e.pointerId);
            }

            if (pointers.current.size === 0) {
                isDragging.current = false;
            }
        };

        const handleWheel = (e: WheelEvent) => {
            if (e.ctrlKey || e.metaKey) {
                // Pinch gesture on trackpad often maps to Ctrl+Wheel
                e.preventDefault();
                const delta = -e.deltaY * 0.01;
                setScale(s => Math.min(Math.max(s + delta, 0.5), 4));
            } else {
                // Standard Pan
                e.preventDefault();
                setPosition(p => ({ x: p.x - e.deltaX, y: p.y - e.deltaY }));
            }
        };

        container.addEventListener('pointerdown', handlePointerDown);
        container.addEventListener('pointermove', handlePointerMove);
        container.addEventListener('pointerup', handlePointerUp);
        container.addEventListener('pointercancel', handlePointerUp);
        container.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            container.removeEventListener('pointerdown', handlePointerDown);
            container.removeEventListener('pointermove', handlePointerMove);
            container.removeEventListener('pointerup', handlePointerUp);
            container.removeEventListener('pointercancel', handlePointerUp);
            container.removeEventListener('wheel', handleWheel);
        };
    }, [position, scale]);

    return (
        <div
            ref={containerRef}
            className={`w-full h-full overflow-hidden bg-[#0d0d0d] relative touch-none cursor-grab active:cursor-grabbing select-none ${className}`}
        >
            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                transformOrigin: 'center'
            }}>
                <div className="absolute -inset-[1000%] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
            </div>

            {/* Content Container */}
            <div
                className="w-full h-full flex items-center justify-center pointer-events-none"
            >
                <motion.div
                    className="origin-center pointer-events-auto"
                    initial={false}
                    animate={{
                        x: position.x,
                        y: position.y,
                        scale: scale
                    }}
                    transition={{ type: "spring", bounce: 0, duration: 0.05 }}
                >
                    <div className="flex flex-col items-center gap-8 min-w-max p-20">
                        {children}
                    </div>
                </motion.div>
            </div>

            {/* Controls */}
            <div ref={controlsRef} className="absolute bottom-6 right-6 flex flex-col gap-2 pointer-events-auto z-[60]">
                <IconButton
                    icon={Plus}
                    onClick={() => setScale(s => Math.min(s + 0.2, 4))}
                    variant="secondary"
                    className="bg-black/90 backdrop-blur border-white/20"
                />
                <IconButton
                    icon={Minus}
                    onClick={() => setScale(s => Math.max(s - 0.2, 0.5))}
                    variant="secondary"
                    className="bg-black/90 backdrop-blur border-white/20"
                />
                <IconButton
                    icon={Maximize}
                    onClick={() => {
                        setScale(1);
                        setPosition({ x: 0, y: 0 });
                    }}
                    variant="secondary"
                    className="bg-black/90 backdrop-blur border-white/20"
                    title="Reset View"
                />
            </div>

            {/* Hint */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none text-white/20 text-xs font-mono uppercase tracking-widest backdrop-blur-sm px-2 py-1 rounded">
                Pan • Pinch to Zoom
            </div>
        </div>
    );
}
