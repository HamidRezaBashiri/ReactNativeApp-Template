import type { AuthService } from '../../contracts';
import { assertFirebaseConfigured } from './firebaseGuard';

export function createFirebaseAuthService(): AuthService {
  return {
    providerName: 'firebase',
    async signIn() {
      return assertFirebaseConfigured('auth.signIn');
    },
    async signOut() {
      return assertFirebaseConfigured('auth.signOut');
    },
    async getSession() {
      return null;
    },
    async refreshSession() {
      return assertFirebaseConfigured('auth.refreshSession');
    },
  };
}
