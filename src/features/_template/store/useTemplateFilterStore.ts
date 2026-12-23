import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { STORAGE_KEYS, zustandStorage } from '@shared/storage';
import type { TemplateFilter } from '../types/template.schema';

interface TemplateFilterState {
  filter: TemplateFilter;
  localNotes: string[];
  setFilter: (filter: TemplateFilter) => void;
  addLocalNote: (title: string) => void;
  reset: () => void;
}

export const useTemplateFilterStore = create<TemplateFilterState>()(
  persist(
    (set) => ({
      filter: 'all',
      localNotes: [],
      setFilter: (filter) => {
        set({ filter });
      },
      addLocalNote: (title) => {
        set((state) => ({ localNotes: [title, ...state.localNotes] }));
      },
      reset: () => {
        set({ filter: 'all', localNotes: [] });
      },
    }),
    {
      name: STORAGE_KEYS.TEMPLATE_FILTER_STORE,
      version: 1,
      storage: createJSONStorage(() => zustandStorage),
      partialize: (state) => ({ filter: state.filter }),
    },
  ),
);
