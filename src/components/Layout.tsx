import React, { useState } from 'react';
import { BookOpen, BrainCircuit, Binary, Box, Calculator, ChevronRight, ChevronDown, Hash, ArrowRightLeft, Octagon, Waves, Cpu, Shield, ArrowDownUp, Maximize, Zap, MemoryStick } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
    onSelectConcept: (id: string) => void;
    activeConcept: string | null;
}

// Nested structure for the sidebar
const CHAPTERS = [
    {
        id: "part-1",
        title: "Part 1: Computing Foundations",
        sections: [
            {
                id: "1.1",
                title: "1.1 Binary & Hardware Basics",
                items: [
                    { icon: Binary, label: "Bit", id: "bit" },
                    { icon: Box, label: "Byte", id: "byte" },
                    { icon: Calculator, label: "Binary Numbers", id: "binary-numbers" },
                    { icon: Hash, label: "Hexadecimal", id: "hexadecimal" },
                    { icon: Octagon, label: "Octal", id: "octal" },
                    { icon: ArrowRightLeft, label: "Two's Complement", id: "twos-complement" },
                    { icon: Waves, label: "Floating Point", id: "floating-point" },
                    { icon: Zap, label: "Bitwise Operations", id: "bitwise-operations" },
                    { icon: Shield, label: "Bit Masking", id: "bit-masking" },
                    { icon: ArrowDownUp, label: "Endianness", id: "endianness" },
                    { icon: Maximize, label: "Word Size", id: "word-size" }
                ]
            },
            {
                id: "1.2",
                title: "1.2 Computer Architecture",
                items: [
                    { icon: Cpu, label: "CPU", id: "cpu" },
                    { icon: MemoryStick, label: "RAM", id: "ram" }
                ]
            }
        ]
    }
];

export function Layout({ children, onSelectConcept, activeConcept }: LayoutProps) {
    // Determine default open state based on activeConcept
    const [expandedChapters, setExpandedChapters] = useState<Set<string>>(() => {
        const defaults = new Set(["part-1"]);
        if (!activeConcept) return defaults;

        for (const chapter of CHAPTERS) {
            for (const section of chapter.sections) {
                if (section.items.some(item => item.id === activeConcept)) {
                    defaults.add(chapter.id);
                    return defaults;
                }
            }
        }
        return defaults;
    });

    const [expandedSections, setExpandedSections] = useState<Set<string>>(() => {
        const defaults = new Set(["1.1"]);
        // If we have an active concept, we want to expand ITS section, not just the default
        if (!activeConcept) return defaults;

        for (const chapter of CHAPTERS) {
            for (const section of chapter.sections) {
                if (section.items.some(item => item.id === activeConcept)) {
                    // We found the section containing the active concept
                    // We can choose to ONLY have this one open, or add it to defaults.
                    // Let's add it to defaults (so 1.1 stays open if user likes, or we can clear defaults).
                    // User request implies "it shouldn't collapse sections", implying we should ensure the active one is open.
                    defaults.add(section.id);
                    return defaults;
                }
            }
        }
        return defaults;
    });

    const toggleChapter = (chapterId: string) => {
        const next = new Set(expandedChapters);
        if (next.has(chapterId)) {
            next.delete(chapterId);
        } else {
            next.add(chapterId);
        }
        setExpandedChapters(next);
    };

    const toggleSection = (sectionId: string) => {
        const next = new Set(expandedSections);
        if (next.has(sectionId)) {
            next.delete(sectionId);
        } else {
            next.add(sectionId);
        }
        setExpandedSections(next);
    };

    return (
        <div className="min-h-screen bg-[#0d0d0d] text-gray-100 font-sans selection:bg-purple-500/30">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[128px]" />
            </div>

            <div className="relative z-10 flex h-screen overflow-hidden">
                {/* Sidebar */}
                <aside className="w-64 hidden md:flex flex-col border-r border-white/5 bg-black/20 backdrop-blur-xl shrink-0">
                    <div className="p-6 border-b border-white/5 cursor-pointer" onClick={() => onSelectConcept('')}>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400 flex items-center gap-2">
                            <BrainCircuit className="w-6 h-6 text-purple-400" />
                            Feynman
                        </h1>
                    </div>

                    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                        {CHAPTERS.map((chapter) => {
                            const isChapterExpanded = expandedChapters.has(chapter.id);
                            return (
                                <div key={chapter.id} className="space-y-1">
                                    {/* Chapter Header */}
                                    <button
                                        onClick={() => toggleChapter(chapter.id)}
                                        className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-gray-300 transition-colors"
                                    >
                                        {isChapterExpanded ? (
                                            <ChevronDown className="w-3 h-3" />
                                        ) : (
                                            <ChevronRight className="w-3 h-3" />
                                        )}
                                        {chapter.title}
                                    </button>

                                    {/* Chapter Content (Sections) */}
                                    {isChapterExpanded && (
                                        <div className="pl-2 space-y-4">
                                            {chapter.sections.map((section) => {
                                                const isSectionExpanded = expandedSections.has(section.id);
                                                return (
                                                    <div key={section.id} className="space-y-1">
                                                        {/* Section Header */}
                                                        <button
                                                            onClick={() => toggleSection(section.id)}
                                                            className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-gray-400/80 uppercase tracking-wider hover:text-white transition-colors"
                                                        >
                                                            {isSectionExpanded ? (
                                                                <ChevronDown className="w-3 h-3 text-gray-600" />
                                                            ) : (
                                                                <ChevronRight className="w-3 h-3 text-gray-600" />
                                                            )}
                                                            {section.title}
                                                        </button>

                                                        {/* Section Content (Items) */}
                                                        {isSectionExpanded && (
                                                            <div className="space-y-1 pl-3 border-l border-white/5 ml-2">
                                                                {section.items.map((item) => {
                                                                    const Icon = item.icon;
                                                                    const isActive = activeConcept === item.id;

                                                                    return (
                                                                        <button
                                                                            key={item.id}
                                                                            onClick={() => onSelectConcept(item.id)}
                                                                            className={`
                                                                                w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors group relative
                                                                                ${isActive
                                                                                    ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                                                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                                                                }
                                                                            `}
                                                                        >
                                                                            <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-purple-400' : 'text-gray-500 group-hover:text-purple-400'}`} />
                                                                            {item.label}
                                                                        </button>
                                                                    );
                                                                })}
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-white/5">
                        <button className="flex items-center gap-3 px-3 py-2 w-full text-sm font-medium text-gray-400 rounded-lg hover:bg-white/5 transition-colors">
                            <BookOpen className="w-4 h-4" />
                            About
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main
                    className="flex-1 overflow-y-auto scroll-smooth"
                    style={{ scrollbarGutter: 'stable' }}
                >
                    {children}
                </main>
            </div>
        </div>
    );
}

