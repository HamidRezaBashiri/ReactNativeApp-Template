export interface DataQueryOptions {
  filters?: Record<string, string | number | boolean>;
  limit?: number;
  offset?: number;
}

export interface DataService {
  readonly providerName: string;
  list<T>(resource: string, options?: DataQueryOptions): Promise<T[]>;
  getById<T>(resource: string, id: string): Promise<T>;
  create<T, TPayload = Record<string, unknown>>(resource: string, payload: TPayload): Promise<T>;
  update<T, TPayload = Partial<Record<string, unknown>>>(
    resource: string,
    id: string,
    payload: TPayload,
  ): Promise<T>;
  remove(resource: string, id: string): Promise<void>;
}
