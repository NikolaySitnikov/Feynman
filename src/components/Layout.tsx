import React from 'react';
import { BookOpen, Atom, Binary, Box, Calculator } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
    onSelectConcept: (id: string) => void;
    activeConcept: string | null;
}

const SIDEBAR_GROUPS = [
    {
        title: "Part 1: Computing Foundations",
        items: [
            { label: "1.1 Binary & Hardware", isHeader: true, id: "header-1.1" },
            { icon: Binary, label: "Bit", id: "bit" },
            { icon: Calculator, label: "Binary Numbers", id: "binary-numbers" },
            { icon: Box, label: "Byte", id: "byte" }
        ]
    }
];

export function Layout({ children, onSelectConcept, activeConcept }: LayoutProps) {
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
                            <Atom className="w-6 h-6 text-purple-400" />
                            Feynman
                        </h1>
                    </div>

                    <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
                        {SIDEBAR_GROUPS.map((group, groupIndex) => (
                            <div key={groupIndex} className="space-y-1">
                                <div className="px-2 mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                                    {group.title}
                                </div>
                                <div className="space-y-1">
                                    {group.items.map((item) => {
                                        if (item.isHeader) {
                                            return (
                                                <div key={item.id} className="px-2 py-2 mt-2 text-xs font-semibold text-gray-400/80 uppercase tracking-wider first:mt-0">
                                                    {item.label}
                                                </div>
                                            );
                                        }

                                        const Icon = item.icon!;
                                        const isActive = activeConcept === item.id;

                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => onSelectConcept(item.id!)}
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
                            </div>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-white/5">
                        <button className="flex items-center gap-3 px-3 py-2 w-full text-sm font-medium text-gray-400 rounded-lg hover:bg-white/5 transition-colors">
                            <BookOpen className="w-4 h-4" />
                            About
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto scroll-smooth">
                    {children}
                </main>
            </div>
        </div>
    );
}
