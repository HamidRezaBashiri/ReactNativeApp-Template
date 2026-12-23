import { AppError, toAppError } from '@shared/api';
import type { FileStorageService, StoredFile, UploadFileInput } from '../../contracts';
import { getSupabaseClient } from './supabaseClient';

export function createSupabaseStorageService(): FileStorageService {
  return {
    providerName: 'supabase',
    async upload(input: UploadFileInput): Promise<StoredFile> {
      try {
        const supabase = getSupabaseClient();
        const { error } = await supabase.storage
          .from(input.bucket)
          .upload(
            input.path,
            input.body,
            input.contentType ? { contentType: input.contentType, upsert: true } : { upsert: true },
          );
        if (error) {
          throw new AppError({
            code: 'server',
            messageKey: 'error:server',
            retryable: false,
            cause: error,
          });
        }
        const { data } = supabase.storage.from(input.bucket).getPublicUrl(input.path);
        return { path: input.path, url: data.publicUrl };
      } catch (error) {
        throw toAppError(error);
      }
    },
    async getPublicUrl(bucket: string, path: string): Promise<string> {
      try {
        const supabase = getSupabaseClient();
        const { data } = supabase.storage.from(bucket).getPublicUrl(path);
        return data.publicUrl;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async remove(bucket: string, path: string): Promise<void> {
      try {
        const supabase = getSupabaseClient();
        const { error } = await supabase.storage.from(bucket).remove([path]);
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
