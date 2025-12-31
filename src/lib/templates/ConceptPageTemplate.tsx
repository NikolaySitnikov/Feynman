import { useState } from 'react';
import type { ConceptPageProps } from '../../concepts/types';
import { ConceptContainer } from '../../components/common/ConceptContainer';
import { InteractiveTrigger } from '../../components/common/InteractiveTrigger';

export function ConceptName({ hierarchy, ...props }: ConceptPageProps) {
    const [isInteractiveOpen, setIsInteractiveOpen] = useState(false);

    const explanation = (
        <div className="space-y-8">
            <section>
                <h3 className="text-2xl font-bold text-white mb-4">The Problem</h3>
                <p className="text-lg text-gray-300">
                    Explain the problem here...
                </p>
            </section>

            <section>
                <div className="w-full max-w-md mx-auto">
                    <InteractiveTrigger onClick={() => setIsInteractiveOpen(true)} />
                </div>
            </section>
        </div>
    );

    return (
        <ConceptContainer
            title="Concept Title"
            hierarchy={hierarchy}
            explanation={explanation}
            visualization={<div>Interactive Component Here</div>}
            isInteractiveOpen={isInteractiveOpen}
            onInteractiveOpen={setIsInteractiveOpen}
            {...props}
            experiments={[
                "Experiment 1",
                "Experiment 2"
            ]}
        />
    );
}
