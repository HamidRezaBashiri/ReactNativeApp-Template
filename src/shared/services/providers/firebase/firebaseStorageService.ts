import type { FileStorageService } from '../../contracts';
import { assertFirebaseConfigured } from './firebaseGuard';

export function createFirebaseStorageService(): FileStorageService {
  return {
    providerName: 'firebase',
    async upload() {
      return assertFirebaseConfigured('storage.upload');
    },
    async getPublicUrl() {
      return assertFirebaseConfigured('storage.getPublicUrl');
    },
    async remove() {
      return assertFirebaseConfigured('storage.remove');
    },
  };
}
