import { create } from 'zustand';
import type { AuthSession } from '@shared/services';
import { STORAGE_KEYS, registerResettableStore, storage } from '@shared/storage';
import type { AuthStatus } from '../types/auth.schema';

interface AuthState {
  status: AuthStatus;
  session: AuthSession | null;
  biometricsEnabled: boolean;
  setStatus: (status: AuthStatus) => void;
  setSession: (session: AuthSession | null, nextStatus?: AuthStatus) => void;
  setBiometricsEnabled: (enabled: boolean) => void;
  enterGuestMode: () => void;
  reset: () => void;
}

function readBiometricsEnabled(): boolean {
  return storage.getBoolean(STORAGE_KEYS.AUTH_BIOMETRICS_ENABLED) ?? false;
}

export const useAuthStore = create<AuthState>((set) => ({
  status: 'bootstrapping',
  session: null,
  biometricsEnabled: readBiometricsEnabled(),
  setStatus: (status) => set({ status }),
  setSession: (session, nextStatus) =>
    set({
      session,
      status: nextStatus ?? (session ? 'authenticated' : 'unauthenticated'),
    }),
  setBiometricsEnabled: (enabled) => {
    storage.setBoolean(STORAGE_KEYS.AUTH_BIOMETRICS_ENABLED, enabled);
    set({ biometricsEnabled: enabled });
  },
  enterGuestMode: () => set({ session: null, status: 'guest' }),
  reset: () =>
    set({
      session: null,
      status: 'unauthenticated',
    }),
}));

registerResettableStore(() => {
  useAuthStore.getState().reset();
});
