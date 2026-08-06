import { create } from 'zustand';
import type { CursorState, CursorVariant } from '../types';

interface AppStoreState {
  isLoaded: boolean;
  soundEnabled: boolean;
  cursorState: CursorState;
  activeSection: string;
  activeProjectModal: string | null;
  setLoaded: (loaded: boolean) => void;
  toggleSound: () => void;
  setCursor: (variant: CursorVariant, text?: string | null) => void;
  resetCursor: () => void;
  setActiveSection: (section: string) => void;
  setActiveProjectModal: (id: string | null) => void;
}

export const useAppStore = create<AppStoreState>((set) => ({
  isLoaded: false,
  soundEnabled: false,
  cursorState: { variant: 'default', text: null },
  activeSection: 'hero',
  activeProjectModal: null,

  setLoaded: (loaded) => set({ isLoaded: loaded }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setCursor: (variant, text = null) => set({ cursorState: { variant, text } }),
  resetCursor: () => set({ cursorState: { variant: 'default', text: null } }),
  setActiveSection: (section) => set({ activeSection: section }),
  setActiveProjectModal: (id) => set({ activeProjectModal: id }),
}));
