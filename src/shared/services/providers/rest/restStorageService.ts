import { httpClient, toAppError } from '@shared/api';
import type { FileStorageService, StoredFile, UploadFileInput } from '../../contracts';

export function createRestStorageService(): FileStorageService {
  return {
    providerName: 'rest',
    async upload(input: UploadFileInput): Promise<StoredFile> {
      try {
        const { data } = await httpClient.post<StoredFile>(
          `/storage/${input.bucket}/${input.path}`,
          input.body,
          input.contentType ? { headers: { 'Content-Type': input.contentType } } : undefined,
        );
        return data;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async getPublicUrl(bucket: string, path: string): Promise<string> {
      try {
        const { data } = await httpClient.get<{ url: string }>(`/storage/${bucket}/${path}/url`);
        return data.url;
      } catch (error) {
        throw toAppError(error);
      }
    },
    async remove(bucket: string, path: string): Promise<void> {
      try {
        await httpClient.delete(`/storage/${bucket}/${path}`);
      } catch (error) {
        throw toAppError(error);
      }
    },
  };
}
