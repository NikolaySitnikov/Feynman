import React, { ComponentType, LazyExoticComponent } from 'react';

// Define the shape of a Concept Component
// It must export a named component that matches the file name (or we can find it).
// For now, we assume the component uses a named export.
type ConceptComponent = ComponentType<any>;

// Registry to hold our map
interface Registry {
    [id: string]: () => Promise<{ [key: string]: ConceptComponent }>;
}

// 1. Auto-discover all concept files
// import.meta.glob is a Vite feature.
// It returns an object like: { './concepts/RAM.tsx': () => import('./concepts/RAM.tsx') }
const modules = import.meta.glob('../concepts/*.tsx') as Record<string, () => Promise<any>>;

// 2. Build the lookup map
// We want to map "ram" -> "RAM.tsx loader"
// We want to map "binary-numbers" -> "BinaryNumbers.tsx loader"
const conceptMap: Registry = {};

for (const path in modules) {
    // Extract filename from path: "../concepts/BinaryNumbers.tsx" -> "BinaryNumbers"
    const fileName = path.split('/').pop()?.replace('.tsx', '');

    if (fileName) {
        // Normalize to lowercase for case-insensitive matching if needed, 
        // OR keep strict mapping.
        // Let's create a "slug" from the filename to match our IDs.
        // Strategy: "BinaryNumbers" -> "binary-numbers", "RAM" -> "ram"
        // But our IDs are manually defined in App.tsx right now. 
        // Let's try to normalize both side to lowercase for matching.

        // We will store by Lowercase Filename for easy lookup.
        conceptMap[fileName.toLowerCase()] = modules[path];
    }
}

/**
 * Dynamically loads a concept component by ID.
 * The ID (e.g., 'ram', 'binary-numbers') is matched against available files.
 */
export function getConceptComponent(id: string): LazyExoticComponent<ConceptComponent> {
    // 1. Normalize ID (remove hyphens to match PascalCase filename if we strip them? 
    //    Actually, "BinaryNumbers" -> "binarynumbers" vs "binary-numbers".
    //    Let's try to match loosely.

    const normalizedId = id.replace(/-/g, '').toLowerCase(); // binary-numbers -> binarynumbers

    // Find matching key in our map
    const match = Object.keys(conceptMap).find(key => key.toLowerCase() === normalizedId);

    if (!match) {
        // Return a dummy 404 component if not found
        return React.lazy(async () => ({
            default: () => React.createElement('div', { className: "text-white p-10" }, `Concept "${id}" not found (File missing?)`)
        }));
    }

    // 2. Return Lazy Component
    return React.lazy(async () => {
        const moduleLoader = conceptMap[match];
        const module = await moduleLoader();

        // We expect a NAMED export matching the filename or just ANY named export?
        // We previously ensured all components have named exports.
        // Let's try to find the export that looks like a React Component.

        // Try finding export that matches filename first (PascalCase)
        // match is "binarynumbers", real filename might be "BinaryNumbers"
        // We don't have the real filename readily available in the key unless we store it.
        // But we can iterate the exports.

        const exports = Object.values(module);
        const Component = exports.find(exp => typeof exp === 'function') as ConceptComponent;

        if (Component) {
            return { default: Component };
        }

        throw new Error(`Module for ${id} does not export a valid React component.`);
    });
}
