"use client";

import { create } from "zustand";

type SearchState = {
  query: string;
  open: boolean;
  setQuery: (query: string) => void;
  setOpen: (open: boolean) => void;
};

export const useSearchStore = create<SearchState>((set) => ({
  query: "",
  open: false,
  setQuery: (query) => set({ query }),
  setOpen: (open) => set({ open })
}));
