import React, { Suspense } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Sparkles, Loader2 } from 'lucide-react';
import { getConceptComponent } from './lib/registry';

// Concept definition for order and metadata
// This list defines the sidebar and navigation order.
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
    onBack: () => navigate(-1),
    prevConcept: prev,
    nextConcept: next
  };

  if (!concept) {
    return <Navigate to="/" replace />;
  }

  // Dynamic Component Loading
  // registry.ts handles finding the file matching `conceptId`
  const ConceptComponent = getConceptComponent(conceptId || '');

  return (
    <Suspense
      key={conceptId}
      fallback={
        <div className="flex items-center justify-center min-h-[500px]">
          <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
        </div>
      }>
      <ConceptComponent {...navProps} />
    </Suspense>
  );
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
      concepts={CONCEPTS} // Pass concepts to layout if needed, or keep hardcoded in sidebar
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
