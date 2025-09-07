import { create } from "zustand";

export const useAppStore = create((set) => ({
  sidebar: false,
  toggleSidebar: () => set((state) => ({ sidebar: !state.sidebar })),
}));
