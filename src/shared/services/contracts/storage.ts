export interface UploadFileInput {
  bucket: string;
  path: string;
  body: Blob | ArrayBuffer | string;
  contentType?: string;
}

export interface StoredFile {
  path: string;
  url: string;
}

export interface FileStorageService {
  readonly providerName: string;
  upload(input: UploadFileInput): Promise<StoredFile>;
  getPublicUrl(bucket: string, path: string): Promise<string>;
  remove(bucket: string, path: string): Promise<void>;
}
