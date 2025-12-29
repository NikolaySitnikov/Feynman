import { useState, useMemo } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { BitGroup } from '../components/common/BitGroup';
import { DataReadout } from '../components/common/DataReadout';

export function FloatingPoint() {
    // 32 bits: 1 Sign, 8 Exponent, 23 Mantissa
    // We'll manage them as a single array for easier math, or separate checks?
    // Let's keep a single array to be true to "32-bit word".
    const [bits, setBits] = useState<boolean[]>(() => {
        const initial = Array(32).fill(false);
        // Default: 1.0
        // Exponent 127 (01111111)
        for (let i = 1; i <= 7; i++) initial[i] = true;
        return initial;
    });

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    // Derived Values
    const { hexValue, equationParts, displayValue } = useMemo(() => {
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

            equation = { sign: bits[0] ? "-" : "+", mantissa: "Inf", exponent: "Inf" };
        } else if (exponentVal === 0) {
            // Denormalized
            result = signBit * mantissaVal * Math.pow(2, 1 - 127);
            displayStr = result.toExponential(4); // Use e-notation for tiny numbers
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

            // Format nicely
            if (Math.abs(result) < 0.0001 || Math.abs(result) > 99999) {
                displayStr = result.toExponential(5);
            } else {
                displayStr = result.toPrecision(7).replace(/\.?0+$/, "");
            }
            if (displayStr === "NaN") displayStr = "NaN"; // Safety

            equation = {
                sign: bits[0] ? "-1" : "+1",
                mantissa: `1.${mantissaVal.toFixed(4).split('.')[1] || '0'}...`,
                exponent: `2^${actualExponent}`
            };
        }

        // Hex representation of the raw bits
        let hex = "";
        for (let i = 0; i < 32; i += 4) {
            const chunk = bits.slice(i, i + 4);
            const val = chunk.reduce((acc, b, idx) => acc + (b ? Math.pow(2, 3 - idx) : 0), 0);
            hex += val.toString(16).toUpperCase();
        }

        return { hexValue: "0x" + hex, equationParts: equation, displayValue: displayStr };
    }, [bits]);

    const explanation = (
        <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
                Physics needs numbers from microscopic atoms to massive galaxies.
                <span className="text-white font-bold"> Floating Point</span> allows us to trade some precision for a huge range using just 32 bits.
            </p>
            <p className="text-sm text-gray-400">
                It's basically <strong>Scientific Notation</strong> in binary:
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 font-mono text-center mb-2">
                <span className="text-red-400">Sign</span> · <span className="text-blue-400">1.Mantissa</span> · 2<sup className="text-green-400">(Exponent - 127)</sup>
            </div>

            <div className="space-y-4">
                <div className="flex gap-3 items-start bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                    <span className="text-red-400 font-bold uppercase tracking-wider text-xs pt-1 w-16 px-1.5 py-0.5 rounded bg-red-500/20 text-center">Sign</span>
                    <span className="text-sm text-gray-300">1 bit. 0 = Positive, 1 = Negative.</span>
                </div>
                <div className="flex gap-3 items-start bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                    <span className="text-green-400 font-bold uppercase tracking-wider text-xs pt-1 w-16 px-1.5 py-0.5 rounded bg-green-500/20 text-center">Exp</span>
                    <span className="text-sm text-gray-300">8 bits. The magnitude (power of 2). Stored with a "bias" of 127, so 0-255 becomes -127 to +128.</span>
                </div>
                <div className="flex gap-3 items-start bg-blue-500/10 p-3 rounded-lg border border-blue-500/20">
                    <span className="text-blue-400 font-bold uppercase tracking-wider text-xs pt-1 w-16 px-1.5 py-0.5 rounded bg-blue-500/20 text-center">Mant</span>
                    <span className="text-sm text-gray-300">23 bits. The precision (fraction). We assume a leading "1." for normalized numbers.</span>
                </div>
            </div>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center gap-8 w-full">
            {/* Top Display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
                <DataReadout
                    label="Decimal Value"
                    value={displayValue}
                    color="text-white"
                    size="xl"
                />
                <DataReadout
                    label="Hex Representation"
                    value={hexValue}
                    color="text-gray-400"
                    size="xl"
                    fontMono={true}
                />
            </div>

            {/* Equation Breakdown */}
            <div className="flex flex-wrap justify-center items-center gap-2 text-sm md:text-lg font-mono bg-black/40 px-6 py-3 rounded-xl border border-white/5">
                <span className="text-red-400 font-bold">{equationParts.sign}</span>
                <span className="text-gray-600">×</span>
                <span className="text-blue-400">{equationParts.mantissa}</span>
                <span className="text-gray-600">×</span>
                <span className="text-green-400">{equationParts.exponent}</span>
            </div>

            {/* Bit Groups */}
            <div className="flex flex-col gap-6 w-full max-w-5xl items-center">
                {/* Row for Sign and Exponent (to keep them somewhat together) */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-12 w-full">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-red-400 font-bold uppercase tracking-wider">Sign (1)</span>
                        <BitGroup
                            bits={[bits[0]]}
                            onChange={() => toggleBit(0)}
                            color="red"
                            showWeights={false}
                        />
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-green-400 font-bold uppercase tracking-wider">Exponent (8)</span>
                        <BitGroup
                            bits={bits.slice(1, 9)}
                            onChange={(i) => toggleBit(1 + i)}
                            color="green"
                            showWeights={false}
                        />
                    </div>
                </div>

                {/* Row for Mantissa */}
                <div className="flex flex-col items-center gap-2 w-full">
                    <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">Mantissa (23 - first 12 shown on mobile)</span>
                    <div className="w-full flex justify-center">
                        {/* We might want to break mantissa into chunks if it's too wide */}
                        {/* BitGroup wraps automatically. */}
                        <BitGroup
                            bits={bits.slice(9)}
                            onChange={(i) => toggleBit(9 + i)}
                            color="blue"
                            showWeights={false}
                            className="max-w-[800px]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const deepDive = {
        title: "Deep Dive",
        sections: [
            {
                title: "Why Exponent 255 is Special",
                content: (
                    <p>
                        The value <strong>255</strong> (all 1s) in the exponent field is reserved.
                        If Mantissa is 0, it means <strong className="text-white">Infinity</strong>.
                        If Mantissa is anything else, it means <strong className="text-white">NaN</strong> (Not a Number).
                    </p>
                )
            },
            {
                title: "Why 23 bits?",
                content: (
                    <p>
                        With 32 bits total, 1 sign + 8 exponent leaves exactly 23 bits for the fraction.
                        This gives about 7 decimal digits of precision. Double precision (64-bit) extends this to 52 bits (15 digits).
                    </p>
                )
            }
        ]
    };

    return (
        <ConceptContainer
            title="Floating Point"
            hierarchy={["Core Concepts", "Real Numbers"]}
            explanation={explanation}
            visualization={visualization}
            deepDive={deepDive}
            onReset={() => {
                const initial = Array(32).fill(false);
                for (let i = 1; i <= 7; i++) initial[i] = true;
                setBits(initial);
            }}
            prevConcept={{ id: 'octal', label: 'Octal' }}
            nextConcept={{ id: 'bitwise-operations', label: 'Bitwise Operations' }}
            experiments={[
                "Make the number Negative by toggling the first bit (Sign).",
                "Create 'Infinity' by setting all Exponent bits to 1, and Mantissa to 0.",
                "See how small of a change the last Mantissa bit makes compared to an Exponent bit."
            ]}
        />
    );
}
