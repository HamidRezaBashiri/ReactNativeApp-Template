import { useAuthStore } from './useAuthStore';

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.getState().reset();
  });

  it('transitions cleanly across authenticated, locked, guest, and reset states', () => {
    useAuthStore.getState().setSession({
      accessToken: 't1',
      user: { id: 'u1', email: 'test@example.com' },
    });
    expect(useAuthStore.getState().status).toBe('authenticated');

    useAuthStore.getState().setStatus('locked');
    expect(useAuthStore.getState().status).toBe('locked');

    useAuthStore.getState().enterGuestMode();
    expect(useAuthStore.getState().status).toBe('guest');
    expect(useAuthStore.getState().session).toBeNull();

    useAuthStore.getState().setBiometricsEnabled(true);
    expect(useAuthStore.getState().biometricsEnabled).toBe(true);

    useAuthStore.getState().reset();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
    expect(useAuthStore.getState().session).toBeNull();
  });
});
