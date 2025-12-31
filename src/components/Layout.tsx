import React, { useState, useEffect } from 'react';
import { BrainCircuit, ChevronRight, ChevronDown, PanelLeft, Menu, X } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
    onSelectConcept: (id: string) => void;
    activeConcept: string | null;
}

// Nested structure for the sidebar
import { CHAPTERS } from '../lib/navigation';


export function Layout({ children, onSelectConcept, activeConcept }: LayoutProps) {
    // Calculate Prev/Next for Persistent Footer
    const { prevConcept, nextConcept } = React.useMemo(() => {
        if (!activeConcept) return { prevConcept: null, nextConcept: null };

        // Flatten all items
        const allItems = CHAPTERS.flatMap(chapter =>
            chapter.sections.flatMap(section => section.items)
        );

        const currentIndex = allItems.findIndex(item => item.id === activeConcept);
        if (currentIndex === -1) return { prevConcept: null, nextConcept: null };

        return {
            prevConcept: currentIndex > 0 ? allItems[currentIndex - 1] : null,
            nextConcept: currentIndex < allItems.length - 1 ? allItems[currentIndex + 1] : null
        };
    }, [activeConcept]);

    const [isCollapsed, setIsCollapsed] = useState(false);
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

    // Auto-expand sidebar when activeConcept changes
    useEffect(() => {
        if (!activeConcept) return;

        for (const chapter of CHAPTERS) {
            for (const section of chapter.sections) {
                if (section.items.some(item => item.id === activeConcept)) {
                    // Expand Chapter
                    setExpandedChapters(prev => {
                        const next = new Set(prev);
                        next.add(chapter.id);
                        return next;
                    });

                    // Expand Section
                    setExpandedSections(prev => {
                        const next = new Set(prev);
                        next.add(section.id);
                        return next;
                    });
                    return; // Found path, stop searching
                }
            }
        }
    }, [activeConcept]);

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

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#0d0d0d] text-gray-100 font-sans selection:bg-purple-500/30">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[128px]" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row h-screen overflow-hidden">

                {/* MOBILE HEADER (Visible only on small screens) */}
                <header className="md:hidden h-16 border-b border-white/5 bg-black/40 backdrop-blur-xl flex items-center justify-between px-4 shrink-0 z-20">
                    <div className="flex items-center gap-3">
                        <BrainCircuit className="w-6 h-6 text-purple-400" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
                            Feynman
                        </span>
                    </div>
                    <button
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="p-2 text-gray-400 hover:text-white"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </header>

                {/* MOBILE MENU OVERLAY */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-50 bg-[#0d0d0d] flex flex-col animate-in fade-in duration-200">
                        {/* Mobile Menu Header */}
                        <div className="h-16 px-4 border-b border-white/5 flex items-center justify-between bg-black/20">
                            <div className="flex items-center gap-3">
                                <BrainCircuit className="w-6 h-6 text-purple-400" />
                                <span className="text-xl font-bold text-white">Menu</span>
                            </div>
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="p-2 text-gray-400 hover:text-white"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Mobile Menu Content */}
                        <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
                            {CHAPTERS.map((chapter) => (
                                <div key={chapter.id} className="space-y-3">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-2">
                                        {chapter.title}
                                    </h3>
                                    <div className="space-y-4 pl-2">
                                        {chapter.sections.map((section) => (
                                            <div key={section.id} className="space-y-2">
                                                <h4 className="text-xs font-semibold text-gray-400/80 uppercase tracking-wider pl-1">
                                                    {section.title}
                                                </h4>
                                                <div className="space-y-1 pl-3 border-l border-white/5 ml-1">
                                                    {section.items.map((item) => {
                                                        const Icon = item.icon;
                                                        const isActive = activeConcept === item.id;
                                                        return (
                                                            <button
                                                                key={item.id}
                                                                onClick={() => {
                                                                    onSelectConcept(item.id);
                                                                    setIsMobileMenuOpen(false);
                                                                }}
                                                                className={`
                                                                    w-full flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-lg transition-colors
                                                                    ${isActive
                                                                        ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                                                    }
                                                                `}
                                                            >
                                                                <Icon className={`w-5 h-5 ${isActive ? 'text-purple-400' : 'text-gray-500'}`} />
                                                                {item.label}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </nav>
                    </div>
                )}

                {/* DESKTOP SIDEBAR */}
                <aside
                    onClick={() => isCollapsed && setIsCollapsed(false)}
                    className={`
                        hidden md:flex flex-col border-r border-white/5 bg-black/20 backdrop-blur-xl shrink-0 
                        transition-all duration-300 ease-in-out relative
                        ${isCollapsed ? 'w-20 cursor-pointer hover:bg-white/5' : 'w-64'}
                    `}
                >
                    {/* Header */}
                    <div className="p-4 h-16 border-b border-white/5 flex items-center justify-between">
                        <div
                            className="flex items-center gap-3 cursor-pointer overflow-hidden"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (!isCollapsed) onSelectConcept('');
                            }}
                            title="Home"
                        >
                            <BrainCircuit className="w-6 h-6 text-purple-400 flex-shrink-0" />
                            <h1 className={`
                                text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400 whitespace-nowrap transition-opacity duration-200
                                ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100'}
                            `}>
                                Feynman
                            </h1>
                        </div>

                        {!isCollapsed && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsCollapsed(true);
                                }}
                                className="text-gray-500 hover:text-white transition-colors p-1"
                                title="Collapse Sidebar"
                            >
                                <PanelLeft className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    {/* Navigation Container */}
                    <div className={`flex-1 flex flex-col overflow-hidden transition-opacity duration-200 ${isCollapsed ? 'opacity-0 invisible' : 'opacity-100 visible'}`}>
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

                        <div className="p-4 border-t border-white/5 shrink-0 hidden">
                            {/* About button removed */}
                        </div>
                    </div>
                </aside>

                {/* Main Content Wrapper */}
                <div className="flex-1 relative flex flex-col min-w-0 overflow-hidden">
                    <main
                        className="flex-1 overflow-y-auto scroll-smooth"
                        style={{ scrollbarGutter: 'stable' }}
                    >
                        {children}
                    </main>

                    {/* Persistent Footer */}
                    {(prevConcept || nextConcept) && !isMobileMenuOpen && (
                        <div className="absolute bottom-0 left-0 right-0 z-30 bg-[#0a0a0a]/90 backdrop-blur-xl border-t border-white/10">
                            <div className="max-w-5xl mx-auto w-full px-6 md:px-12 py-4 flex justify-between items-center">
                                {prevConcept ? (
                                    <button
                                        onClick={() => onSelectConcept(prevConcept.id)}
                                        className="group flex flex-col items-start gap-1 p-2 rounded-xl hover:bg-white/5 transition-colors text-left"
                                    >
                                        <span className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1 group-hover:text-gray-400">
                                            <ChevronRight className="w-3 h-3 rotate-180 transition-transform group-hover:-translate-x-1" /> Previous
                                        </span>
                                        <span className="text-lg font-bold text-gray-300 group-hover:text-white transition-colors">
                                            {prevConcept.label}
                                        </span>
                                    </button>
                                ) : <div />}

                                {nextConcept ? (
                                    <button
                                        onClick={() => onSelectConcept(nextConcept.id)}
                                        className="group flex flex-col items-end gap-1 p-2 rounded-xl hover:bg-white/5 transition-colors text-right"
                                    >
                                        <span className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1 group-hover:text-gray-400">
                                            Next <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                                        </span>
                                        <span className="text-lg font-bold text-gray-300 group-hover:text-white transition-colors">
                                            {nextConcept.label}
                                        </span>
                                    </button>
                                ) : <div />}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

