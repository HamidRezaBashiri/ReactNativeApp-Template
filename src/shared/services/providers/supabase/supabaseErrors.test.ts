import { mapSupabaseError } from './supabaseErrors';

describe('mapSupabaseError', () => {
  it('maps PostgREST and Auth error codes accurately', () => {
    expect(mapSupabaseError({ code: 'PGRST116' }).code).toBe('not_found');
    expect(mapSupabaseError({ code: '42501' }).code).toBe('forbidden');
    expect(mapSupabaseError({ code: '23505' }).code).toBe('validation');
    expect(mapSupabaseError({ code: 'invalid_credentials' }).code).toBe('unauthorized');
    expect(mapSupabaseError({ message: 'Invalid login credentials' }).code).toBe('unauthorized');
    expect(mapSupabaseError({ message: 'Failed to fetch' }).code).toBe('network');
    expect(mapSupabaseError({ message: 'Failed to fetch' }).retryable).toBe(true);
    expect(mapSupabaseError({ status: 503 }).code).toBe('server');
    expect(mapSupabaseError({ message: 'unexpected' }).code).toBe('server');
  });
});
