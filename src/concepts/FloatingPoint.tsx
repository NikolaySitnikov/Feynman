import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ConceptContainer } from '../components/ConceptContainer';

export function FloatingPoint({ onNavigate, onBack, prevConcept, nextConcept }: {
    onNavigate?: (id: string) => void;
    onBack?: () => void;
    prevConcept?: { id: string; label: string } | null;
    nextConcept?: { id: string; label: string } | null;
}) {
    // 32 bits: 1 Sign, 8 Exponent, 23 Mantissa
    // Initial: 0 01111111 00000... (1.0)
    // 0 01111111 00000000000000000000000
    const [bits, setBits] = useState<boolean[]>(() => {
        const initial = Array(32).fill(false);
        // Set Exponent to 127 (01111111) for 1.0
        for (let i = 1; i <= 7; i++) initial[i] = true;
        initial[8] = false; // LSB of exponent is 0
        return initial;
    });

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    const { valueStr, equationParts } = useMemo(() => {
        const signBit = bits[0] ? -1 : 1;

        let exponentVal = 0;
        for (let i = 1; i <= 8; i++) {
            if (bits[i]) exponentVal += Math.pow(2, 8 - i);
        }

        let mantissaVal = 0;
        for (let i = 9; i < 32; i++) {
            if (bits[i]) mantissaVal += Math.pow(2, -(i - 8));
        }

        let result = 0;
        let displayStr = "";
        let equation = { sign: "", mantissa: "", exponent: "" };

        // Special Cases
        if (exponentVal === 255) {
            if (mantissaVal !== 0) displayStr = "NaN";
            else displayStr = bits[0] ? "-Infinity" : "+Infinity";
        } else if (exponentVal === 0) {
            // Denormalized
            result = signBit * mantissaVal * Math.pow(2, 1 - 127);
            displayStr = result.toString(); // Simple for now
            equation = {
                sign: bits[0] ? "-" : "+",
                mantissa: `0.${mantissaVal.toString().split('.')[1] || '0'}`,
                exponent: "2^-126 (Denorm)"
            };
        } else {
            // Normalized
            const actualExponent = exponentVal - 127;
            const actualMantissa = 1 + mantissaVal;
            result = signBit * actualMantissa * Math.pow(2, actualExponent);
            displayStr = result.toPrecision(7); // Show significant digits

            equation = {
                sign: bits[0] ? "-1" : "+1",
                mantissa: `1.${mantissaVal.toString().split('.')[1] || '0'}`, // rough approx visual
                exponent: `2^(${exponentVal} - 127) = 2^${actualExponent}`
            };

            // Refine Mantissa display for equation
            // 23 bits -> fraction
            // Let's just show the calculated value 1.xxxxx
            equation.mantissa = actualMantissa.toFixed(4);
        }

        return {
            valueStr: displayStr,
            equationParts: equation
        };
    }, [bits]);

    const explanation = (
        <div className="space-y-6 font-light leading-relaxed">
            <p>
                Imagine you have a tiny strip of paper and you need to write down the number <code className="text-purple-300">0.0000000000000001</code>.
                You'd run out of space writing zeros!
            </p>
            <p>
                Physics has solved this with <strong>Scientific Notation</strong> (e.g., <code className="text-blue-300">1.0</code> × 10<sup className="text-green-300">-16</sup>).
                Computers do the exact same thing, but in <strong>Binary</strong>.
            </p>
            <p>
                We sacrifice some "perfect accuracy" to handle both <em>massive</em> galaxies and <em>microscopic</em> atoms using the same 32 bits.
            </p>

            <div className="bg-white/5 p-4 rounded-lg border border-white/10 font-mono text-center text-sm md:text-base my-4">
                <span className="text-red-400">Sign</span> · <span className="text-blue-400">1.Mantissa</span> · 2<sup className="text-green-400">(Exponent - 127)</sup>
            </div>

            <ul className="space-y-4 mt-4 text-sm text-gray-300">
                <li className="flex gap-3 items-start">
                    <span className="text-red-400 font-bold w-16 shrink-0 pt-1">Sign</span>
                    <span>Just a switch. <strong className="text-white">+</strong> or <strong className="text-white">-</strong>.</span>
                </li>
                <li className="flex gap-3 items-start">
                    <span className="text-green-400 font-bold w-16 shrink-0 pt-1">Exponent</span>
                    <span>
                        "The Magnitude". This decides <em>where the dot floats</em>.
                        <br />
                        <span className="text-white/50 text-xs">
                            Why minus 127? It lets us use the numbers 0-255 to represent powers from <code className="text-green-300">2^-127</code> (tiny) to <code className="text-green-300">2^128</code> (huge) without needing a second sign bit.
                        </span>
                    </span>
                </li>
                <li className="flex gap-3 items-start">
                    <span className="text-blue-400 font-bold w-16 shrink-0 pt-1">Mantissa</span>
                    <span>
                        "The Precision". This is the actual pattern of digits. Since binary numbers in scientific notation always start with 1 (e.g. 1.01...), we get that "1." for free!
                    </span>
                </li>
            </ul>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                    Deep Dive
                </h3>

                <div className="space-y-4">
                    <div>
                        <h4 className="font-bold text-green-300 mb-1">Why does Exponent 255 = Infinity?</h4>
                        <p className="text-sm text-gray-400">
                            The standard creators reserved the specific value <strong>255</strong> (all 1s) for special cases.
                            <br />
                            If the Exponent is 255 and Mantissa is 0, it means <strong>Infinity</strong> (too big to store).
                            <br />
                            If the Exponent is 255 and Mantissa is <em>not</em> 0, it means <strong>NaN</strong> (Not a Number, like dividing by zero).
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-blue-300 mb-1">Why exactly 23 bits for Mantissa?</h4>
                        <p className="text-sm text-gray-400">
                            It's a compromise! We only have 32 bits total.
                            <br />
                            1 bit for Sign + 8 bits for Range (Exponent) left exactly <strong>23 bits</strong> for Precision.
                            <br />
                            If we wanted more precision, we'd need a "Double" (64-bit), which gives 52 bits for the mantissa.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-orange-300 mb-1">What is the limit of precision?</h4>
                        <p className="text-sm text-gray-400">
                            Single precision gives you about <strong>7 decimal digits</strong> of accuracy.
                            <br />
                            This is why <code className="bg-white/10 px-1 rounded text-xs">0.1 + 0.2 != 0.3</code> in many languages!
                            The computer physically cannot represent <code className="bg-white/10 px-1 rounded text-xs">0.1</code> perfectly with just 23 bits.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center justify-center h-full gap-8">

            {/* Main Result Display */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center min-w-[280px]">
                <div className="text-sm text-gray-500 uppercase tracking-widest mb-2">Decimal Value</div>
                <div className="text-4xl md:text-5xl font-mono font-bold text-white break-all text-center">
                    {valueStr}
                </div>
                {/* Equation Breakdown */}
                <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs md:text-sm font-mono opacity-80">
                    <span className="text-red-400">{equationParts.sign}</span>
                    <span>×</span>
                    <span className="text-blue-400">{equationParts.mantissa}</span>
                    <span>×</span>
                    <span className="text-green-400">{equationParts.exponent}</span>
                </div>
            </div>

            {/* Bit Toggles */}
            <div className="w-full max-w-5xl space-y-4">

                {/* Headers */}
                <div className="flex text-xs uppercase font-bold tracking-widest px-1">
                    <div className="w-[3.125%] text-center text-red-500">S</div>
                    <div className="w-[25%] text-center text-green-500">Exponent (8)</div>
                    <div className="flex-1 text-center text-blue-500">Mantissa (23)</div>
                </div>

                {/* Bits Row */}
                <div className="flex flex-wrap gap-y-2 gap-x-[1px] md:gap-x-1 justify-center">
                    {bits.map((isOn, index) => {
                        let colorClass = "";
                        let groupLabel = "";
                        if (index === 0) {
                            colorClass = isOn ? "bg-red-500 border-red-400" : "bg-red-900/30 border-red-900/50";
                            groupLabel = "Sign";
                        } else if (index < 9) {
                            colorClass = isOn ? "bg-green-500 border-green-400" : "bg-green-900/30 border-green-900/50";
                            groupLabel = "Exp";
                        } else {
                            colorClass = isOn ? "bg-blue-500 border-blue-400" : "bg-blue-900/30 border-blue-900/50";
                            groupLabel = "Mant";
                        }

                        return (
                            <motion.button
                                key={index}
                                layout
                                onClick={() => toggleBit(index)}
                                className={`
                                    w-6 h-10 md:w-8 md:h-12 rounded flex items-center justify-center border transition-all relative group
                                    ${colorClass}
                                    ${isOn ? 'shadow-[0_0_8px_currentColor]' : 'hover:border-white/30'}
                                `}
                                title={`${groupLabel} bit ${index}`}
                            >
                                <span className={`text-[10px] md:text-xs font-mono ${isOn ? 'text-white font-bold' : 'text-gray-500'}`}>
                                    {isOn ? '1' : '0'}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            <div className="text-center text-xs text-gray-500 max-w-lg">
                Tip: Toggle Exponent bits to change magnitude, Mantissa bits to add precision.
            </div>

        </div>
    );

    return (
        <ConceptContainer
            title="Floating Point"
            explanation={explanation}
            visualization={visualization}
            hierarchy={["Part 1: Computing Foundations", "1.1 Binary & Hardware Basics"]}
            prerequisites={[{ label: "Binary Numbers", id: "binary-numbers" }]}
            onNavigate={onNavigate}
            onBack={onBack}
            prevConcept={prevConcept}
            nextConcept={nextConcept}
            onReset={() => {
                const initial = Array(32).fill(false);
                for (let i = 1; i <= 7; i++) initial[i] = true; // 1.0 again
                setBits(initial);
            }}
            experiments={[
                "Make the number Negative by toggling the first bit (Sign).",
                "Create 'Infinity' by setting all Exponent bits (Green) to 1, and Mantissa (Blue) to 0.",
                "See how small of a change the last Mantissa bit makes compared to an Exponent bit."
            ]}
        />
    );
}
