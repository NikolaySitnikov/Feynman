import { Zap, AlertTriangle, Lightbulb } from 'lucide-react';
import { RegistersVisualizer } from './components/RegistersVisualizer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';

export default function Registers(props: any) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-6">
            {/* The Problem */}
            <ConceptHighlight title="The Problem: Where does the work happen?" color="red" icon={AlertTriangle}>
                <p>
                    Your computer has lots of memory: <InlineHighlight color="purple">RAM</InlineHighlight> (The Supermarket) and <InlineHighlight color="blue">Cache</InlineHighlight> (The Pantry).
                </p>
                <p className="mt-2">
                    But here is the catch: The CPU cannot "chop an onion" while it's still in the pantry. It must bring the ingredient to the <InlineHighlight color="green">Cutting Board</InlineHighlight> first.
                </p>
                <p className="mt-2">
                    That cutting board is the <strong>Register</strong>. It is the <em>only</em> place where the CPU can actually modify data.
                </p>
            </ConceptHighlight>

            {/* The Solution */}
            <div>
                <h3 className="text-xl font-semibold text-slate-200 mb-3">The Hierarchy of Speed</h3>
                <p className="text-gray-400 mb-4">
                    To understand why Registers are special, we have to look at the distance.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                        <div className="text-purple-400 font-bold mb-1">RAM</div>
                        <div className="text-sm text-slate-400">The Supermarket</div>
                        <div className="text-xs text-slate-500 mt-2">Huge, but a 10-minute drive away.</div>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                        <div className="text-blue-400 font-bold mb-1">Cache (L1/L2)</div>
                        <div className="text-sm text-slate-400">The Pantry</div>
                        <div className="text-xs text-slate-500 mt-2">Closer, but you still have to walk to it.</div>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-lg border-2 border-green-500/50 shadow-lg shadow-green-500/10">
                        <div className="text-green-400 font-bold mb-1">Registers</div>
                        <div className="text-sm text-slate-400">The Hands / Cutting Board</div>
                        <div className="text-xs text-slate-500 mt-2">Zero distance. Instant access.</div>
                    </div>
                </div>
            </div>

            {/* Application */}
            <div className="bg-slate-800/30 p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="flex items-center gap-2 text-blue-300 font-semibold mb-2">
                    <Lightbulb size={18} />
                    Why can't we just use Cache?
                </h4>
                <p className="text-sm text-gray-300">
                    Cache is just a "storage mirror". It holds copies of data. Registers are "operational storage".
                    When you perform an instruction like <code>ADD A, B</code>, the values <em>must</em> be physically present in the register file to flow through the ALU (Arithmetic Logic Unit).
                </p>
            </div>

            {/* Interactive Trigger */}
            <InteractiveBox title="Try It Yourself: The Chef's Workflow" icon={Zap}>
                <p className="text-gray-300 mb-4">
                    You are the CPU. Your job is to ADD two numbers.
                    <br />
                    1. Fetch ingredients from RAM (Pantry) to Registers (Cutting Board).
                    <br />
                    2. Chop them (Execute instruction).
                </p>
                <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
            </InteractiveBox>
        </div>
    );

    return (
        <ConceptContainer
            title="Registers"
            explanation={explanation}
            visualization={<RegistersVisualizer />}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            {...props}
        />
    );
}
