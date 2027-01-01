import { create, type StateCreator } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { ViewMode } from "./types";

interface SceneState {
  viewMode: ViewMode;
  gridVisible: boolean;
  toggleViewMode: () => void;
  toggleGridVisible: () => void;
}

const sceneStore: StateCreator<SceneState> = (set, get) => ({
  viewMode: "3d",
  gridVisible: true,
  toggleViewMode: () => {
    set({ viewMode: get().viewMode === "2d" ? "3d" : "2d" });
  },
  toggleGridVisible: () => {
    set({ gridVisible: !get().gridVisible });
  },
});

const useSceneStore = create<SceneState>()(
  persist(sceneStore, {
    name: "scene-storage",
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({ 
      viewMode: state.viewMode,
      gridVisible: state.gridVisible, 
    }),
  }),
);

export const useViewMode = () => useSceneStore((state) => state.viewMode);
export const useGridVisible = () => useSceneStore((state) => state.gridVisible);
export const toggleViewMode = () => useSceneStore.getState().toggleViewMode();
export const toggleGridVisible = () => useSceneStore.getState().toggleGridVisible();