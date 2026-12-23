import type { StateStorage } from 'zustand/middleware';
import { storage } from './storage';

export const zustandStorage: StateStorage = {
  getItem: (name) => storage.getString(name) ?? null,
  setItem: (name, value) => {
    storage.setString(name, value);
  },
  removeItem: (name) => {
    storage.remove(name);
  },
};
