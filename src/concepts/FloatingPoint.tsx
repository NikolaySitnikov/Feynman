import { useState, useMemo } from 'react';
import { ConceptContainer } from '../components/common/ConceptContainer';
import { InteractiveTrigger } from '../components/common/InteractiveTrigger';
import { BitGroup } from '../components/common/BitGroup';
import { DataReadout } from '../components/common/DataReadout';
import { Info, Calculator } from 'lucide-react';
import { ConceptHighlight } from '../components/common/ConceptHighlight';
import { InlineHighlight } from '../components/common/InlineHighlight';
import { InteractiveBox } from '../components/common/InteractiveBox';
import { motion, AnimatePresence } from 'framer-motion';

export function FloatingPoint({ hierarchy, ...props }: any) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    // 32 bits: 1 Sign, 8 Exponent, 23 Mantissa
    const [bits, setBits] = useState<boolean[]>(() => {
        const initial = Array(32).fill(false);
        // Default: 1.0 (Sign 0, Exp 127, Mantissa 0)
        // Exponent 127 is 01111111
        for (let i = 1; i <= 7; i++) initial[i] = true;
        return initial;
    });

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = !newBits[index];
        setBits(newBits);
    };

    // Derived Values Calculation
    const { hexValue, equationParts, displayValue, isSpecial } = useMemo(() => {
        const signBit = bits[0] ? -1 : 1;

        // Extract Exponent (8 bits)
        let exponentVal = 0;
        for (let i = 1; i <= 8; i++) {
            if (bits[i]) exponentVal += Math.pow(2, 8 - i);
        }

        // Extract Mantissa (23 bits)
        let mantissaVal = 0;
        for (let i = 9; i < 32; i++) {
            if (bits[i]) mantissaVal += Math.pow(2, -(i - 8));
        }

        let result = 0;
        let displayStr = "";
        let equation = { sign: "", mantissa: "", exponent: "" };
        let isSpecialCase = false;

        // IEEE 754 Special Cases
        if (exponentVal === 255) {
            isSpecialCase = true;
            if (mantissaVal !== 0) {
                displayStr = "NaN";
                equation = { sign: bits[0] ? "-" : "+", mantissa: "NaN", exponent: "Inf" };
            } else {
                displayStr = bits[0] ? "-Infinity" : "+Infinity";
                equation = { sign: bits[0] ? "-" : "+", mantissa: "Inf", exponent: "Inf" };
            }
        } else if (exponentVal === 0) {
            // Denormalized (Subnormal) numbers
            // Exponent is implicitly -126 (1-127), and no leading 1 in mantissa
            result = signBit * mantissaVal * Math.pow(2, -126);

            if (mantissaVal === 0) {
                // True Zero
                displayStr = bits[0] ? "-0" : "0";
                equation = { sign: bits[0] ? "-" : "+", mantissa: "0.0", exponent: "2^-127" };
            } else {
                displayStr = result.toExponential(4);
                equation = {
                    sign: bits[0] ? "-" : "+",
                    // Use full precision decimal string for the significand
                    mantissa: mantissaVal.toString(),
                    exponent: "2^-126"
                };
            }
        } else {
            // Normalized numbers
            // Formula: (-1)^S * (1 + Mantissa) * 2^(Exponent - 127)
            const actualExponent = exponentVal - 127;
            const actualMantissa = 1 + mantissaVal;
            result = signBit * actualMantissa * Math.pow(2, actualExponent);

            // Display Formatting
            if (Math.abs(result) < 0.0001 && result !== 0) {
                displayStr = result.toExponential(4);
            } else if (Math.abs(result) > 99999) {
                displayStr = result.toExponential(4);
            } else {
                displayStr = parseFloat(result.toPrecision(7)).toString();
            }

            equation = {
                sign: bits[0] ? "-1" : "+1",
                // Use full precision decimal string for the significand (1 + M)
                mantissa: actualMantissa.toString(),
                exponent: `2^${actualExponent}`
            };
        }

        // Hex representation
        let hex = "";
        for (let i = 0; i < 32; i += 4) {
            const chunk = bits.slice(i, i + 4);
            const val = chunk.reduce((acc, b, idx) => acc + (b ? Math.pow(2, 3 - idx) : 0), 0);
            hex += val.toString(16).toUpperCase();
        }

        return { hexValue: "0x" + hex, equationParts: equation, displayValue: displayStr, isSpecial: isSpecialCase };
    }, [bits]);

    const explanation = (
        <div className="space-y-6">
            <ConceptHighlight title="The Scale of the Universe Problem" color="red" icon={Calculator}>
                <p>
                    Imagine you're a physicist. In the morning, you're calculating the distance between galaxies (<InlineHighlight color="purple">10^22 meters</InlineHighlight>).
                    By lunch, you're measuring the width of an atom (<InlineHighlight color="purple">10^-10 meters</InlineHighlight>).
                </p>
                <p className="mt-4">
                    A standard number system is like a fixed ruler. It's either great for counting apples (integers) or great for measuring galaxies, but not both.
                    If you tried to measure an atom with a "galaxy ruler", it would just read "0". You need a ruler that <InlineHighlight color="blue">adapts</InlineHighlight>.
                </p>
            </ConceptHighlight>

            <ConceptHighlight title="The 'Aha!' Moment" color="blue" icon={Info}>
                <p>
                    We don't need infinite precision everywhere. We just need to know <strong>where the decimal point is</strong>.
                    This is "Floating Point" &mdash; we let the dot <InlineHighlight color="blue">float</InlineHighlight> to where the action is.
                </p>
            </ConceptHighlight>

            <ConceptHighlight title="The Secret Formula" color="purple" icon={Calculator}>
                <p>
                    Computer engineers created a clever way to pack all this into just 32 bits using a strict recipe (IEEE 754):
                </p>

                <div className="font-mono text-center md:text-left bg-black/30 p-4 rounded-xl border border-white/5 my-4 overflow-x-auto">
                    <p className="text-lg md:text-xl mb-2 whitespace-nowrap">
                        <span className="text-gray-400">Value = </span>
                        <span className="text-red-400">(-1)<sup>S</sup></span>
                        <span className="text-gray-400"> × </span>
                        <span className="text-blue-400">1.Mantissa</span>
                        <span className="text-gray-400"> × </span>
                        <span className="text-green-400">2<sup>(Exponent - 127)</sup></span>
                    </p>
                </div>

                <ul className="space-y-4 marker:text-gray-500 list-disc pl-4 text-gray-300">
                    <li>
                        <strong className="text-red-400">Sign (S):</strong> Is it positive or negative? Simple.
                    </li>
                    <li>
                        <strong className="text-green-400">Exponent:</strong> The "Magnifier". It slides the decimal point left or right. We subtract 127 so we can have tiny numbers (negative powers) and huge numbers (positive powers).
                    </li>
                    <li>
                        <strong className="text-blue-400">Mantissa:</strong> The "Precision". These are the actual significant digits. Because binary numbers in scientific notation always start with "1.", we get that "1" for free and don't even store it!
                    </li>
                </ul>
            </ConceptHighlight>

            <InteractiveBox title="Try It Yourself" icon={Calculator}>
                <p className="text-gray-300 mb-4">
                    Don't just take my word for it. Flip the bits below and watch how the formula updates in real-time.
                </p>
                <InteractiveTrigger
                    onClick={() => setIsInteractiveOpen(true)}
                />
            </InteractiveBox>
        </div>
    );

    const visualization = (
        <div className="flex flex-col items-center gap-8 w-full max-w-5xl mx-auto p-4">
            {/* Main Readout */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
            >
                <DataReadout
                    label="Decimal Value"
                    value={displayValue}
                    color={isSpecial ? "text-amber-400" : "text-white"}
                    size="xl"
                    className="w-full"
                />
                <DataReadout
                    label="Hex (Memory)"
                    value={hexValue}
                    color="text-gray-400"
                    size="xl"
                    fontMono={true}
                    className="w-full"
                />
            </motion.div>

            {/* Formula Breakdown */}
            <div className="w-full bg-black/40 border border-white/10 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Calculator className="w-24 h-24" />
                </div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">The Formula</h4>

                <div className="flex flex-wrap justify-center items-baseline gap-2 md:gap-4 font-mono text-lg md:text-2xl">
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-gray-500 text-xs uppercase">Sign</span>
                        <span className="text-red-400 font-bold">{equationParts.sign === "+" && bits[0] ? "-1" : (equationParts.sign === "-" ? "-1" : "+1")}</span>
                    </div>
                    <span className="text-gray-600">×</span>
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-gray-500 text-xs uppercase">Mantissa</span>
                        <span className="text-blue-400">{equationParts.mantissa}</span>
                    </div>
                    <span className="text-gray-600">×</span>
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-gray-500 text-xs uppercase">Exponent</span>
                        <span className="text-green-400">{equationParts.exponent}</span>
                    </div>
                </div>
            </div>

            {/* Interactive Bit Editor */}
            <div className="flex flex-col gap-8 w-full">
                {/* Sign & Exponent Group */}
                <div className="flex flex-wrap md:flex-nowrap gap-6">
                    {/* Sign Bit */}
                    <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 flex flex-col items-center gap-4 flex-shrink-0">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="w-2 h-2 rounded-full bg-red-400" />
                            <span className="text-red-400 font-bold text-sm uppercase tracking-wider">Sign (1)</span>
                        </div>
                        <BitGroup
                            bits={[bits[0]]}
                            onChange={() => toggleBit(0)}
                            color="red"
                            showWeights={false}
                            className="justify-center"
                        />
                        <p className="text-xs text-red-300/60 text-center max-w-[100px]">
                            0 = Pos (+)<br />1 = Neg (-)
                        </p>
                    </div>

                    {/* Exponent Bits */}
                    <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 flex flex-col items-center gap-4 flex-grow min-w-[280px]">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="w-2 h-2 rounded-full bg-green-400" />
                            <span className="text-green-400 font-bold text-sm uppercase tracking-wider">Exponent (8)</span>
                        </div>
                        <BitGroup
                            bits={bits.slice(1, 9)}
                            onChange={(i) => toggleBit(1 + i)}
                            color="green"
                            showWeights={false}
                            className="justify-center flex-wrap"
                        />
                        <p className="text-xs text-green-300/60 text-center">
                            Bias of 127. <br />
                            <span className="font-mono text-green-400">Value - 127 = Actual Exp</span>
                        </p>
                    </div>
                </div>

                {/* Mantissa Bits */}
                <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex flex-col items-center gap-4 w-full">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="w-2 h-2 rounded-full bg-blue-400" />
                        <span className="text-blue-400 font-bold text-sm uppercase tracking-wider">Mantissa (23)</span>
                    </div>
                    {/* 
                         We split the 23-bit mantissa into two rows for better readability on smaller screens, 
                         or just rely on wrapping. BitGroup wraps. 
                    */}
                    <BitGroup
                        bits={bits.slice(9)}
                        onChange={(i) => toggleBit(9 + i)}
                        color="blue"
                        showWeights={false}
                        className="justify-center max-w-full"
                    />
                    <div className="flex justify-between w-full px-4 text-xs text-blue-300/40">
                        <span>Most Significant</span>
                        <span>Least Significant (Precision)</span>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isSpecial && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="flex items-center gap-3 bg-amber-500/20 border border-amber-500/30 text-amber-200 px-4 py-3 rounded-lg max-w-lg"
                    >
                        <Info className="w-5 h-5 flex-shrink-0" />
                        <p className="text-sm">
                            <strong>Special Case Detected:</strong> When the Exponent is all 1s (255), the number represents Infinity (if mantissa is 0) or Not a Number (NaN) (if mantissa is non-zero).
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );

    const deepDive = {
        title: "Deep Dive",
        sections: [
            {
                title: "Why 127 Bias?",
                content: (
                    <p>
                        Why not use Two's Complement for the exponent? Because using a "Bias" (adding 127 to the real exponent) makes it easier for circuits to compare numbers.
                        To check if Number A is bigger than Number B, the hardware can just compare their bits like regular unsigned integers!
                        Negative exponents become small positive numbers (0-126), and positive exponents become large ones (128-255).
                    </p>
                )
            },
            {
                title: "The 'Hidden' 1",
                content: (
                    <p>
                        In Scientific Notation, we always adjust the number so there's exactly one non-zero digit before the dot (e.g., <span className="font-mono">1.5 × 10<sup>3</sup></span>).
                        In binary, there is <em>only</em> one non-zero digit: 1!
                        Since we know it's always there, we don't even bother storing it. We get 24 bits of precision from just 23 stored bits. Free precision!
                    </p>
                )
            }
        ]
    };

    return (
        <ConceptContainer
            title="Floating Point"
            hierarchy={hierarchy}
            explanation={explanation}
            visualization={visualization}
            deepDive={deepDive}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            onReset={() => {
                const initial = Array(32).fill(false);
                for (let i = 1; i <= 7; i++) initial[i] = true;
                setBits(initial);
            }}
            {...props}
            experiments={[
                "Make 'Infinity': Set Exponent to all 1s and Mantissa to 0.",
                "Make 'Zero': Set everything to 0.",
                "Observe Precision: Flip the last bit of the Mantissa. How much does the value change?",
                "Observe Range: Flip the first bit of the Exponent. How drastically does the value jump?"
            ]}
        />
    );
}

export default FloatingPoint;
