import type { DataService } from '../../contracts';
import { assertFirebaseConfigured } from './firebaseGuard';

export function createFirebaseDataService(): DataService {
  return {
    providerName: 'firebase',
    async list() {
      return assertFirebaseConfigured('data.list');
    },
    async getById() {
      return assertFirebaseConfigured('data.getById');
    },
    async create() {
      return assertFirebaseConfigured('data.create');
    },
    async update() {
      return assertFirebaseConfigured('data.update');
    },
    async remove() {
      return assertFirebaseConfigured('data.remove');
    },
  };
}
