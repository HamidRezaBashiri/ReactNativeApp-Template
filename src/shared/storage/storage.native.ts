import { createMMKV } from 'react-native-mmkv';
import type { KeyValueStorage } from './types';

const mmkv = createMMKV({
  id: 'app-template-storage',
});

export const storage: KeyValueStorage = {
  getString: (key) => mmkv.getString(key),
  setString: (key, value) => {
    mmkv.set(key, value);
  },
  getBoolean: (key) => mmkv.getBoolean(key),
  setBoolean: (key, value) => {
    mmkv.set(key, value);
  },
  getNumber: (key) => mmkv.getNumber(key),
  setNumber: (key, value) => {
    mmkv.set(key, value);
  },
  remove: (key) => {
    mmkv.remove(key);
  },
  contains: (key) => mmkv.contains(key),
  clearAll: () => {
    mmkv.clearAll();
  },
};
