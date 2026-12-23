import { httpClient, toAppError } from '@shared/api';
import type { DataQueryOptions, DataService } from '../../contracts';

export function createRestDataService(): DataService {
  return {
    providerName: 'rest',
    async list<T>(resource: string, options?: DataQueryOptions): Promise<T[]> {
      try {
        const { data } = await httpClient.get<T[]>(`/${resource}`, {
          params: {
            ...options?.filters,
            ...(options?.limit !== undefined ? { limit: options.limit } : {}),
            ...(options?.offset !== undefined ? { offset: options.offset } : {}),
          },
        });
        return data;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async getById<T>(resource: string, id: string): Promise<T> {
      try {
        const { data } = await httpClient.get<T>(`/${resource}/${id}`);
        return data;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async create<T, TPayload = Record<string, unknown>>(
      resource: string,
      payload: TPayload,
    ): Promise<T> {
      try {
        const { data } = await httpClient.post<T>(`/${resource}`, payload);
        return data;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async update<T, TPayload = Partial<Record<string, unknown>>>(
      resource: string,
      id: string,
      payload: TPayload,
    ): Promise<T> {
      try {
        const { data } = await httpClient.patch<T>(`/${resource}/${id}`, payload);
        return data;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async remove(resource: string, id: string): Promise<void> {
      try {
        await httpClient.delete(`/${resource}/${id}`);
      } catch (error) {
        throw toAppError(error);
      }
    },
  };
}
