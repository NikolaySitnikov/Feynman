import { useState, useMemo } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { Hash, Eye, Pencil, Play, AlertCircle } from 'lucide-react';

export function Octal({ hierarchy, ...props }: any) {
    const [isVisualizerOpen, setIsVisualizerOpen] = useState(false);

    // Visualizer State
    // [Owner, Group, Public] - each is a number 0-7
    // Actually, let's store bits: [r,w,x, r,w,x, r,w,x]
    const [permissions, setPermissions] = useState<boolean[]>([
        true, true, true,  // Owner: 7 (rwx)
        true, false, true, // Group: 5 (r-x)
        true, false, true  // Public: 5 (r-x)
    ]);

    const togglePermission = (index: number) => {
        const newPerms = [...permissions];
        newPerms[index] = !newPerms[index];
        setPermissions(newPerms);
    };

    // Calculations
    const octalDigits = useMemo(() => {
        const digits = [];
        for (let i = 0; i < 3; i++) {
            const start = i * 3;
            // 4, 2, 1 weights
            const val = (permissions[start] ? 4 : 0) +
                (permissions[start + 1] ? 2 : 0) +
                (permissions[start + 2] ? 1 : 0);
            digits.push(val);
        }
        return digits;
    }, [permissions]);

    const octalString = octalDigits.join('');

    // Explanation Content
    const explanation = (
        <div className="space-y-6">
            <div className="prose prose-invert">
                <p className="text-xl text-blue-100 leading-relaxed">
                    Imagine you're trying to read a long binary number like <code className="text-purple-400 font-mono">111101101</code>.
                    It's a blurry mess of ones and zeros, right?
                </p>
                <p className="text-gray-300">
                    Your brain isn't built for binary. But computer scientists are lazy (in a smart way).
                    They noticed something elegant: if you group bits into <strong>threes</strong>, magic happens.
                </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Hash className="w-5 h-5 text-orange-400" />
                    The Magic of 3 Bits
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <p className="text-sm text-gray-400 mb-2">Maximum value of 3 bits:</p>
                        <div className="font-mono text-lg flex items-center gap-2">
                            <span className="text-purple-400">111</span>
                            <span>=</span>
                            <span className="text-orange-400">7</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                            (4 + 2 + 1 = 7)
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 mb-2">So, one octal digit (0-7):</p>
                        <div className="text-lg text-white">
                            Perfectly represents <span className="font-bold text-orange-400">3 bits</span>.
                        </div>
                    </div>
                </div>
            </div>

            <div className="prose prose-invert">
                <h3 className="text-xl font-bold text-white mt-8">Why does this satisfy us?</h3>
                <p className="text-gray-300">
                    Because we can "chunk" data. Instead of saying <span className="text-purple-400 font-mono">111 101 101</span>,
                    we say <span className="text-orange-400 font-bold font-mono">755</span>. It's the same data, just compressed for humans.
                </p>

                <h3 className="text-xl font-bold text-white mt-8">The Killer App: Unix Permissions</h3>
                <p className="text-gray-300">
                    The biggest place you'll see Octal today is in file permissions on Linux/Mac/Unix servers.
                    Every file has three groups of users: <strong>Owner</strong>, <strong>Group</strong>, and <strong>Public</strong>.
                </p>
                <p className="text-gray-300">
                    Each group gets 3 bits of permission: <strong>Read (4)</strong>, <strong>Write (2)</strong>, and <strong>Execute (1)</strong>.
                </p>
            </div>

            <div className="my-8">
                <InteractiveTrigger
                    onClick={() => setIsVisualizerOpen(true)}
                />
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                <div className="space-y-1">
                    <h4 className="text-blue-400 font-bold text-sm">A "Confusing" Detail</h4>
                    <p className="text-sm text-blue-200/80">
                        Why is Octal "Base-8" if it goes 0-7? Because that's 8 total digits! just like Decimal (Base-10) goes 0-9.
                        It resets at 8 (becoming 10 in octal).
                    </p>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center gap-8 w-full max-w-4xl mx-auto p-4">
            {/* Terminal Preview */}
            <div className="w-full bg-black/80 rounded-lg p-6 font-mono text-sm md:text-base border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-2 text-gray-500">
                    <span>$</span>
                    <span>ls -l script.sh</span>
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                    <span className="text-white">
                        <span className="text-gray-500">-</span>
                        <span className={permissions[0] ? "text-green-400" : "text-gray-700"}>r</span>
                        <span className={permissions[1] ? "text-yellow-400" : "text-gray-700"}>w</span>
                        <span className={permissions[2] ? "text-red-400" : "text-gray-700"}>x</span>
                        <span className={permissions[3] ? "text-green-400" : "text-gray-700"}>r</span>
                        <span className={permissions[4] ? "text-yellow-400" : "text-gray-700"}>w</span>
                        <span className={permissions[5] ? "text-red-400" : "text-gray-700"}>x</span>
                        <span className={permissions[6] ? "text-green-400" : "text-gray-700"}>r</span>
                        <span className={permissions[7] ? "text-yellow-400" : "text-gray-700"}>w</span>
                        <span className={permissions[8] ? "text-red-400" : "text-gray-700"}>x</span>
                    </span>
                    <span>nikolay</span>
                    <span>staff</span>
                    <span>script.sh</span>
                </div>

                <div className="mt-6 flex items-center gap-2">
                    <span className="text-green-500">➜</span>
                    <span className="text-blue-400">~</span>
                    <span className="text-white">chmod</span>
                    <span className="text-orange-400 font-bold text-xl">{octalString}</span>
                    <span className="text-white">script.sh</span>
                    <span className="animate-pulse inline-block w-2.5 h-5 bg-gray-500 align-middle ml-1" />
                </div>
            </div>

            {/* Interactive Groups */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {['Owner', 'Group', 'Public'].map((label, groupIdx) => (
                    <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-4">
                        <div className="flex justify-between items-center">
                            <h4 className="font-bold text-gray-300 uppercase tracking-wider text-sm">{label}</h4>
                            <div className="text-3xl font-mono font-bold text-orange-400">
                                {octalDigits[groupIdx]}
                            </div>
                        </div>

                        <div className="space-y-2">
                            {['Read (4)', 'Write (2)', 'Execute (1)'].map((permLabel, permIdx) => {
                                const globalIdx = groupIdx * 3 + permIdx;
                                const isOn = permissions[globalIdx];
                                const icons = [Eye, Pencil, Play];
                                const Icon = icons[permIdx];

                                return (
                                    <button
                                        key={permLabel}
                                        onClick={() => togglePermission(globalIdx)}
                                        className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${isOn
                                            ? 'bg-blue-500/20 border-blue-500/50 text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                                            : 'bg-black/20 border-white/5 text-gray-600 hover:bg-white/5'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon className={`w-4 h-4 ${isOn ? 'text-blue-400' : 'text-gray-600'}`} />
                                            <span className="font-medium text-sm">{permLabel.split(' ')[0]}</span>
                                        </div>
                                        <span className={`font-mono text-xs ${isOn ? 'text-orange-400' : 'text-gray-700'}`}>
                                            {permLabel.split(' ')[1].replace(/[()]/g, '')}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="pt-2 border-t border-white/5 flex justify-between text-xs font-mono text-gray-500">
                            <span>{permissions[groupIdx * 3] ? '1' : '0'}</span>
                            <span>{permissions[groupIdx * 3 + 1] ? '1' : '0'}</span>
                            <span>{permissions[groupIdx * 3 + 2] ? '1' : '0'}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center space-y-2">
                <p className="text-gray-400 text-sm">
                    Toggle switches to match <span className="text-white font-mono">rwx</span> permissions.
                </p>
                <div className="inline-flex items-center gap-4 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                    <div className="flex flex-col items-center">
                        <span className="text-xs text-gray-500 uppercase">Binary</span>
                        <span className="font-mono text-purple-400">
                            {permissions.map(b => b ? '1' : '0').join('').match(/.{1,3}/g)?.join(' ')}
                        </span>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div className="flex flex-col items-center">
                        <span className="text-xs text-gray-500 uppercase">Octal</span>
                        <span className="font-mono text-orange-400 text-lg">{octalString}</span>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <ConceptContainer
            title="Octal"
            hierarchy={hierarchy || ["Binary & Hardware Basics", "Octal"]}
            explanation={explanation}
            visualization={visualization}
            isInteractiveOpen={isVisualizerOpen}
            onInteractiveOpen={setIsVisualizerOpen}
            onReset={() => setPermissions([true, true, true, true, false, true, true, false, true])} // Reset to 755
            {...props}
        />
    );
}
