import { create, type StateCreator } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Room, ViewMode } from "./types";

interface SceneState {
  viewMode: ViewMode;
  gridVisible: boolean;
  room: Room | null;

  toggleViewMode: () => void;
  toggleGridVisible: () => void;
  setRoom: (room: Room | null) => void;
}

const TEST_ROOM: Room = {
  walls: [
    {
      id: "wall-1",
      startPoint: { x: -3, y: 0, z: -2 },
      endPoint: { x: 3, y: 0, z: -2 },
      height: 2.7,
      thickness: 0.2,
    },
    {
      id: "wall-2",
      startPoint: { x: 3, y: 0, z: -2 },
      endPoint: { x: 3, y: 0, z: 2 },
      height: 2.7,
      thickness: 0.2,
    },
    {
      id: "wall-3",
      startPoint: { x: 3, y: 0, z: 2 },
      endPoint: { x: -3, y: 0, z: 2 },
      height: 2.7,
      thickness: 0.2,
    },
    {
      id: "wall-4",
      startPoint: { x: -3, y: 0, z: 2 },
      endPoint: { x: -3, y: 0, z: -2 },
      height: 2.7,
      thickness: 0.2,
    },
  ],
};

const sceneStore: StateCreator<SceneState> = (set, get) => ({
  viewMode: "3d",
  gridVisible: true,
  room: TEST_ROOM,

  toggleViewMode: () => {
    set({ viewMode: get().viewMode === "2d" ? "3d" : "2d" });
  },
  toggleGridVisible: () => {
    set({ gridVisible: !get().gridVisible });
  },
  setRoom: (room: Room | null) => {
    set({ room });
  },
});

const useSceneStore = create<SceneState>()(
  persist(sceneStore, {
    name: "scene-storage",
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({ 
      viewMode: state.viewMode,
      gridVisible: state.gridVisible,
      room: state.room,
    }),
  }),
);

export const useViewMode = () => useSceneStore((state) => state.viewMode);
export const useGridVisible = () => useSceneStore((state) => state.gridVisible);
export const useRoom = () => useSceneStore((state) => state.room);

export const toggleViewMode = () => useSceneStore.getState().toggleViewMode();
export const toggleGridVisible = () => useSceneStore.getState().toggleGridVisible();
export const setRoom = (room: Room | null) => useSceneStore.getState().setRoom(room);