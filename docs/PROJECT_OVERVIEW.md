# Feynman Interactive Explainer - Project Overview

## Mission
To explain complex programming concepts using:
1.  **Feynman's Teaching Method**: First principles, vivid analogies, no jargon.
2.  **Interactive Visualizations**: Tangible "toys" the user can manipulate to understand the system.

## Tech Stack
-   **Framework**: React 19 + Vite (TypeScript)
-   **Styling**: Tailwind CSS v4
-   **Animation**: Framer Motion
-   **Icons**: Lucide React
-   **Utilities**: `clsx` + `tailwind-merge` for class management

## Directory Structure
```
src/
├── components/         # Shared UI components
│   ├── Layout.tsx      # Main sidebar + content shell
│   └── ConceptContainer.tsx # Template for all concept pages
├── concepts/           # INDIVIDUAL CONCEPTS (Add new ones here)
│   └── Bit.tsx         # Example concept implementation
├── lib/               
│   └── utils.ts        # Helper functions (cn)
├── App.tsx             # Main entry & Routing logic
└── main.tsx            # DOM mounting
```

## Design System
-   **Theme**: Dark mode ("near-black" `#0d0d0d`).
-   **Aesthetic**: Glassmorphism (bg-white/5, backdrop-blur), Gradients (Purple/Blue), Glow effects.
-   **Typography**: Inter (sans-serif), Monospace for numbers/code.
