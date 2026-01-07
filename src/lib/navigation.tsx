import { Binary, Box, Calculator, Hash, Octagon, ArrowRightLeft, Waves, Zap, Shield, ArrowDownUp, Maximize, Cpu, MemoryStick, HardDrive, Timer, Grid, Layers, BookOpen, ScanLine, ClipboardList } from 'lucide-react';
import { MotherboardIcon } from '../components/common/MotherboardIcon';

export const CHAPTERS = [
    {
        id: "part-1",
        title: "Part 1: Computing Foundations",
        sections: [
            {
                id: "1.1",
                title: "1.1 Binary & Hardware Basics",
                items: [
                    { icon: Binary, label: "Bit", id: "bit" },
                    { icon: Box, label: "Byte", id: "byte", prerequisites: ['bit'] },
                    { icon: Calculator, label: "Binary Numbers", id: "binary-numbers", prerequisites: ['bit'] },
                    { icon: Hash, label: "Hexadecimal", id: "hexadecimal", prerequisites: ['binary-numbers'] },
                    { icon: Octagon, label: "Octal", id: "octal", prerequisites: ['binary-numbers'] },
                    { icon: ArrowRightLeft, label: "Two's Complement", id: "twos-complement", prerequisites: ['binary-numbers'] },
                    { icon: Waves, label: "Floating Point", id: "floating-point", prerequisites: ['binary-numbers'] },
                    { icon: Zap, label: "Bitwise Operations", id: "bitwise-operations", prerequisites: ['binary-numbers'] },
                    { icon: Shield, label: "Bit Masking", id: "bit-masking", prerequisites: ['bitwise-operations'] },
                    { icon: ArrowDownUp, label: "Endianness", id: "endianness", prerequisites: ['byte'] },
                    { icon: Maximize, label: "Word Size", id: "word-size", prerequisites: ['byte'] }
                ]
            },
            {
                id: "1.2",
                title: "1.2 Computer Architecture",
                items: [
                    { icon: Cpu, label: "CPU", id: "cpu" },
                    { icon: ClipboardList, label: "Registers", id: "registers", prerequisites: ['cpu'] },
                    { icon: Grid, label: "CPU Cores", id: "cpu-cores", prerequisites: ['cpu'] },
                    { icon: Layers, label: "Hardware Threads", id: "hardware-threads", prerequisites: ['cpu-cores'] },
                    { icon: Timer, label: "Clock Speed", id: "clock-speed", prerequisites: ['cpu'] },
                    { icon: MemoryStick, label: "RAM", id: "ram" },
                    { icon: BookOpen, label: "CPU Cache", id: "cpu-cache", prerequisites: ['cpu', 'ram'] },
                    { icon: ScanLine, label: "Cache Line", id: "cache-line", prerequisites: ['cpu-cache'] },
                    { icon: HardDrive, label: "Storage", id: "storage" },
                    { icon: MotherboardIcon, label: "Motherboard", id: "motherboard", prerequisites: ['cpu', 'ram'] }
                ]
            }
        ]
    }
];

// Flat list for simple linear navigation (prev/next)
export const CONCEPTS = CHAPTERS.flatMap(chapter =>
    chapter.sections.flatMap(section => section.items)
);

/**
 * Returns the breadcrumb hierarchy for a given concept ID.
 * Example: ["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]
 */
export function getConceptHierarchy(conceptId: string): string[] {
    for (const chapter of CHAPTERS) {
        for (const section of chapter.sections) {
            if (section.items.some(item => item.id === conceptId)) {
                return [chapter.title, section.title];
            }
        }
    }
    return [];
}
