import { AppError, toAppError } from '@shared/api';
import type { DataQueryOptions, DataService } from '../../contracts';
import { getSupabaseClient } from './supabaseClient';

export function createSupabaseDataService(): DataService {
  return {
    providerName: 'supabase',
    async list<T>(resource: string, options?: DataQueryOptions): Promise<T[]> {
      try {
        const supabase = getSupabaseClient();
        let query = supabase.from(resource).select('*');

        if (options?.filters) {
          for (const [key, value] of Object.entries(options.filters)) {
            query = query.eq(key, value);
          }
        }
        if (options?.limit !== undefined) {
          const start = options.offset ?? 0;
          query = query.range(start, start + options.limit - 1);
        }

        const { data, error } = await query;
        if (error) {
          throw new AppError({
            code: 'server',
            messageKey: 'error:server',
            retryable: true,
            cause: error,
          });
        }
        return (data ?? []) as T[];
      } catch (error) {
        throw toAppError(error);
      }
    },
    async getById<T>(resource: string, id: string): Promise<T> {
      try {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase.from(resource).select('*').eq('id', id).single();
        if (error) {
          throw new AppError({
            code: 'not_found',
            messageKey: 'error:notFound',
            retryable: false,
            cause: error,
          });
        }
        return data as T;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async create<T, TPayload = Record<string, unknown>>(
      resource: string,
      payload: TPayload,
    ): Promise<T> {
      try {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase
          .from(resource)
          .insert(payload as Record<string, unknown>)
          .select('*')
          .single();
        if (error) {
          throw new AppError({
            code: 'server',
            messageKey: 'error:server',
            retryable: false,
            cause: error,
          });
        }
        return data as T;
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
        const supabase = getSupabaseClient();
        const { data, error } = await supabase
          .from(resource)
          .update(payload as Record<string, unknown>)
          .eq('id', id)
          .select('*')
          .single();
        if (error) {
          throw new AppError({
            code: 'server',
            messageKey: 'error:server',
            retryable: false,
            cause: error,
          });
        }
        return data as T;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async remove(resource: string, id: string): Promise<void> {
      try {
        const supabase = getSupabaseClient();
        const { error } = await supabase.from(resource).delete().eq('id', id);
        if (error) {
          throw new AppError({
            code: 'server',
            messageKey: 'error:server',
            retryable: false,
            cause: error,
          });
        }
      } catch (error) {
        throw toAppError(error);
      }
    },
  };
}
