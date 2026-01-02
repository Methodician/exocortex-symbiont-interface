import { create } from 'zustand';
import { Artifact } from '@/models/Artifact';

interface UIState {
    // Layout
    leftPaneWidth: number;
    rightPaneWidth: number;
    setLeftPaneWidth: (width: number) => void;
    setRightPaneWidth: (width: number) => void;

    // Navigation
    activeArtifact: Artifact | null;
    setActiveArtifact: (artifact: Artifact | null) => void;

    // Data
    artifacts: Artifact[];
    isLoading: boolean;
    refreshArtifacts: () => Promise<void>;
    updateActiveArtifact: (content: any) => Promise<void>;

    // Context
    isDraftingOpen: boolean;
    toggleDrafting: () => void;
}

export const useUIStore = create<UIState>((set, get) => ({
    leftPaneWidth: 20, // Percentage
    rightPaneWidth: 30, // Percentage
    setLeftPaneWidth: (width) => set({ leftPaneWidth: width }),
    setRightPaneWidth: (width) => set({ rightPaneWidth: width }),

    activeArtifact: null,
    setActiveArtifact: (artifact) => set({ activeArtifact: artifact }),

    artifacts: [],
    isLoading: false,

    refreshArtifacts: async () => {
        // Dynamically import to avoid Server Side Issues if checking env in module scope
        const { ArtifactService } = await import('@/services/artifactService');
        set({ isLoading: true });
        try {
            // Hardcoded user ID for now - eventually comes from Auth
            const items = await ArtifactService.listArtifacts('user-1');
            set({ artifacts: items, isLoading: false });
        } catch (error) {
            console.error("Failed to fetch artifacts", error);
            set({ isLoading: false });
        }
    },

    updateActiveArtifact: async (content) => {
        const { activeArtifact } = get();
        if (!activeArtifact) return;

        const { ArtifactService } = await import('@/services/artifactService');

        // Optimistic update
        const updated = { ...activeArtifact, content };
        set({ activeArtifact: updated });

        await ArtifactService.updateArtifact(activeArtifact.id, { content });

        // Refresh list to show latest state
        get().refreshArtifacts();
    },

    isDraftingOpen: true,
    toggleDrafting: () => set((state) => ({ isDraftingOpen: !state.isDraftingOpen })),
}));
