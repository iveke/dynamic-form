import { Item } from "@/types";
import { create } from "zustand";

interface ItemListState {
  items: Item[];
  addItem: (item: Item) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updateItem: Partial<Item>) => void;
}

export const useItemListState = create<ItemListState>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [item, ...state.items] })),
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  updateItem: (id, updateItem) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, ...updateItem } : i
      ),
    })),
}));
