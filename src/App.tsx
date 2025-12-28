import { useState } from 'react';
import { Layout } from './components/Layout';
import { Sparkles } from 'lucide-react';
import { Bit } from './concepts/Bit';
import { Byte } from './concepts/Byte';
import { BinaryNumbers } from './concepts/BinaryNumbers';

function App() {
  const [activeConcept, setActiveConcept] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const handleNavigate = (conceptId: string) => {
    if (activeConcept === conceptId) return;
    if (activeConcept) {
      setHistory((prev) => [...prev, activeConcept]);
    }
    setActiveConcept(conceptId);
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const newHistory = [...history];
    const previous = newHistory.pop();
    setHistory(newHistory);
    if (previous) setActiveConcept(previous);
  };

  const renderContent = () => {
    switch (activeConcept) {
      case 'bit':
        return <Bit onNavigate={handleNavigate} onBack={history.length > 0 ? handleBack : undefined} />;
      case 'byte':
        // @ts-ignore: onNavigate/onBack will be added to props in next step
        return <Byte onNavigate={handleNavigate} onBack={history.length > 0 ? handleBack : undefined} />;
      case 'binary-numbers':
        return <BinaryNumbers onNavigate={handleNavigate} onBack={history.length > 0 ? handleBack : undefined} />;
      default:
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
  };

  return (
    <Layout onSelectConcept={handleNavigate} activeConcept={activeConcept}>
      {/* Force re-mount on concept change for clean animation */}
      <div key={activeConcept} className="h-full">
        {renderContent()}
      </div>
    </Layout>
  );
}

export default App;
