import { IconButton } from './IconButton';
import { Play, Pause, StepForward, RotateCcw } from 'lucide-react';

interface SimulationControlsProps {
    isPlaying: boolean;
    onPlayPause: () => void;
    onStep: () => void;
    onReset: () => void;
    stepEnabled?: boolean;
    resetEnabled?: boolean;
    label?: string; // Optional description text
    className?: string;
}

export function SimulationControls({
    isPlaying,
    onPlayPause,
    onStep,
    onReset,
    stepEnabled = true,
    resetEnabled = true,
    label,
    className = ''
}: SimulationControlsProps) {

    return (
        <div className={`flex flex-col items-center gap-2 ${className}`}>
            <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
                {/* Reset */}
                <IconButton
                    icon={RotateCcw}
                    onClick={onReset}
                    disabled={!resetEnabled}
                    variant="ghost"
                    size="md"
                    title="Reset Simulation"
                />

                <div className="w-px h-6 bg-white/10 mx-1" />

                {/* Step */}
                <IconButton
                    icon={StepForward}
                    onClick={onStep}
                    disabled={!stepEnabled || isPlaying}
                    variant="secondary"
                    size="md"
                    title="Step Forward"
                />

                {/* Play/Pause */}
                <IconButton
                    icon={isPlaying ? Pause : Play}
                    onClick={onPlayPause}
                    variant="primary"
                    size="md"
                    label={isPlaying ? "Pause" : "Auto"}
                    className="min-w-[100px]"
                />
            </div>

            {label && (
                <span className="text-xs text-gray-500 font-medium">
                    {label}
                </span>
            )}
        </div>
    );
}
