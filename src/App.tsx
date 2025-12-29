import { Routes, Route, useNavigate, useLocation, useParams, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Sparkles } from 'lucide-react';
import { Bit } from './concepts/Bit';
import { Byte } from './concepts/Byte';
import { WordSize } from './concepts/WordSize';
import { BinaryNumbers } from './concepts/BinaryNumbers';
import { Hexadecimal } from './concepts/Hexadecimal';
import { TwosComplement } from './concepts/TwosComplement';
import { Octal } from './concepts/Octal';
import { FloatingPoint } from './concepts/FloatingPoint';
import { BitwiseOperations } from './concepts/BitwiseOperations';
import { BitMasking } from './concepts/BitMasking';
import { Endianness } from './concepts/Endianness';
import { RAM } from './concepts/RAM';
import { Cpu } from './concepts/Cpu';

// Concept definition for order and metadata
const CONCEPTS = [
  { id: 'bit', label: 'Bit' },
  { id: 'byte', label: 'Byte' },
  { id: 'binary-numbers', label: 'Binary Numbers' },
  { id: 'hexadecimal', label: 'Hexadecimal' },
  { id: 'octal', label: 'Octal' },
  { id: 'twos-complement', label: "Two's Complement" },
  { id: 'floating-point', label: "Floating Point" },
  { id: 'bitwise-operations', label: "Bitwise Operations" },
  { id: 'bit-masking', label: "Bit Masking" },
  { id: 'endianness', label: "Endianness" },
  { id: 'word-size', label: 'Word Size' },
  { id: 'cpu', label: 'CPU' },
  { id: 'ram', label: 'RAM' }
];

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-8 space-y-6">
      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-500/20 to-blue-500/20 flex items-center justify-center border border-white/10 blur-xl absolute" />
      <div className="relative">
        <Sparkles className="w-16 h-16 text-purple-400 mb-4 mx-auto" />
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-4">
          Feynman Explainer
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          "I couldn't reduce it to the freshman level. That means we really don't understand it."
        </p>
      </div>

      <div className="mt-12 p-6 glass-panel max-w-lg w-full">
        <h2 className="text-lg font-semibold text-white mb-2">Ready to Learn?</h2>
        <p className="text-gray-400 mb-6">
          Select a concept from the sidebar to begin your interactive journey.
        </p>
        <div className="flex justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

function ConceptLoader() {
  const { conceptId } = useParams();
  const navigate = useNavigate();

  // Find current concept index
  const index = CONCEPTS.findIndex(c => c.id === conceptId);
  const concept = CONCEPTS[index];

  // Calculate adjacent concepts
  const prev = index > 0 ? CONCEPTS[index - 1] : null;
  const next = index < CONCEPTS.length - 1 ? CONCEPTS[index + 1] : null;

  const navProps = {
    onNavigate: (id: string) => navigate(`/concepts/${id}`),
    // Using simple back navigation; if more complex history is needed, could use location state
    onBack: () => navigate(-1),
    prevConcept: prev,
    nextConcept: next
  };

  if (!concept) {
    return <Navigate to="/" replace />;
  }

  // Render the appropriate component
  switch (conceptId) {
    case 'bit': return <Bit {...navProps} />;
    case 'byte': return <Byte {...navProps} />;
    case 'word-size': return <WordSize {...navProps} />;
    case 'binary-numbers': return <BinaryNumbers {...navProps} />;
    case 'hexadecimal': return <Hexadecimal {...navProps} />;
    case 'octal': return <Octal {...navProps} />;
    case 'twos-complement': return <TwosComplement {...navProps} />;
    case 'floating-point': return <FloatingPoint {...navProps} />;
    case 'bitwise-operations': return <BitwiseOperations {...navProps} />;
    case 'bit-masking': return <BitMasking {...navProps} />;
    case 'endianness': return <Endianness {...navProps} />;
    case 'cpu': return <Cpu {...navProps} />;
    case 'ram': return <RAM {...navProps} />;
    default: return <Navigate to="/" replace />;
  }
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Extract active concept from URL for sidebar highlighting
  // Path format: /concepts/:id
  const match = location.pathname.match(/\/concepts\/([^/]+)/);
  const activeConcept = match ? match[1] : null;

  return (
    <Layout
      onSelectConcept={(id) => navigate(id ? `/concepts/${id}` : '/')}
      activeConcept={activeConcept}
    >
      <div className="h-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/concepts/:conceptId" element={<ConceptLoader />} />
          {/* Catch-all redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Layout>
  );
}

export default App;
