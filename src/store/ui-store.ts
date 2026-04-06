import { create } from "zustand";

export type QuickAddEntity =
  | "lead"
  | "client"
  | "project"
  | "task"
  | "content"
  | "automation"
  | "idea"
  | "knowledge";

interface UiState {
  commandOpen: boolean;
  quickAddOpen: boolean;
  quickAddEntity: QuickAddEntity;
  setCommandOpen: (open: boolean) => void;
  openQuickAdd: (entity?: QuickAddEntity) => void;
  setQuickAddOpen: (open: boolean) => void;
  setQuickAddEntity: (entity: QuickAddEntity) => void;
}

export const useUiStore = create<UiState>((set) => ({
  commandOpen: false,
  quickAddOpen: false,
  quickAddEntity: "lead",
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  openQuickAdd: (entity = "lead") =>
    set({
      quickAddOpen: true,
      quickAddEntity: entity,
    }),
  setQuickAddOpen: (quickAddOpen) => set({ quickAddOpen }),
  setQuickAddEntity: (quickAddEntity) => set({ quickAddEntity }),
}));
