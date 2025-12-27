# How to Add a New Concept

Follow these steps to add a new interactive concept to the platform.

## 1. Create the Component
Create a new file in `src/concepts/`, e.g., `src/concepts/Recursion.tsx`.
Use the `ConceptContainer` component to structure your page.

```tsx
import React from 'react';
import { ConceptContainer } from '../components/ConceptContainer';

export function Recursion() {
  const explanation = (
    <div>
      <p>Your Feynman-style explanation here...</p>
    </div>
  );

  const visualization = (
    <div>
      {/* Your Interactive React Component */}
    </div>
  );

  return (
    <ConceptContainer
      title="Recursion"
      explanation={explanation}
      visualization={visualization}
      experiments={[
        "Try doing X...",
        "What happens if you Y?",
      ]}
    />
  );
}
```

## 2. Register in Navigation (Sidebar)
Open `src/components/Layout.tsx`.
Add your concept to the `SIDEBAR_ITEMS` array.

```tsx
import { ArrowRightLeft } from 'lucide-react'; // Import an appropriate icon

const SIDEBAR_ITEMS = [
  { icon: Binary, label: 'Bit', id: 'bit' },
  { icon: ArrowRightLeft, label: 'Recursion', id: 'recursion' }, // <--- Add this
];
```

## 3. Register in Router/App
Open `src/App.tsx`.
Import your component and add a case to the `renderContent` switch statement.

```tsx
import { Recursion } from './concepts/Recursion';

// ... inside renderContent()
switch (activeConcept) {
  case 'bit':
    return <Bit />;
  case 'recursion':  // <--- Add this
    return <Recursion />;
  // ...
}
```

## Checklist for Quality
- [ ] **Explanation**: Does it use a real-world analogy? (No abstract jargon first).
- [ ] **Visualization**: Is it interactive? (User must *do* something, not just watch).
- [ ] **Experiments**: Are there 3 concrete things the user can try?
- [ ] **Design**: Does it use the `glass-panel` and `text-purple-400` aesthetic?
