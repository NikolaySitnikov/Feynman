export interface ConceptPageProps {
    /**
     * Breadcrumb hierarchy (e.g. ["Part 1", "Binary"])
     */
    hierarchy: string[];

    /**
     * Navigation callback to jump to another concept
     */
    onNavigate: (id: string) => void;

    /**
     * Callback to go back one step in history
     */
    onBack: () => void;

    /**
     * Previous concept object (for linear navigation)
     */
    prevConcept?: { id: string; label: string; icon: any } | null;

    /**
     * Next concept object (for linear navigation)
     */
    nextConcept?: { id: string; label: string; icon: any } | null;

    /**
     * Resolved prerequisite objects
     */
    prerequisites?: { id: string; label: string }[];

    // Allow other props to be harmlessly passed through
    [key: string]: any;
}
