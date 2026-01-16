import { ItemUnit } from "@/types";
import { create } from "zustand";

interface FormState {
  name: string;
  unit: ItemUnit | null;
  rate: number | null;
  update: (field: Partial<FormState>) => void;
  reset: () => void;
}

export const useFormState = create<FormState>((set) => ({
  name: "",
  unit: null,
  rate: null,
  update: (field: Partial<Omit<FormState, "update">>) =>
    set((state) => ({ ...state, ...field })),
  reset: () => set({ name: "", unit: null, rate: null }),
}));
