import { assertValidProductionEnv, parseEnv, PLACEHOLDER_API_BASE_URL } from './env';

describe('env', () => {
  it('parses safe defaults when raw env is empty', () => {
    const parsed = parseEnv({});
    expect(parsed.APP_ENV).toBe('development');
    expect(parsed.APP_NAME).toBe('AppTemplate');
    expect(parsed.API_BASE_URL).toBe(PLACEHOLDER_API_BASE_URL);
    expect(parsed.DEEP_LINK_SCHEME).toBe('apptemplate');
    expect(parsed.AUTH_REQUIRED).toBe(true);
    expect(parsed.BIOMETRICS_ENABLED).toBe(true);
    expect(parsed.ENABLE_OFFLINE_PERSISTENCE).toBe(true);
    expect(parsed.LOG_LEVEL).toBe('debug');
    expect(parsed.FIREBASE_ENABLED).toBe(false);
    expect(parsed.SENTRY_DSN).toBe('');
  });

  it('parses staging and production build variants', () => {
    const parsed = parseEnv({
      APP_ENV: 'production',
      APP_NAME: 'MyApp',
      API_BASE_URL: 'https://api.myapp.com',
      DEEP_LINK_SCHEME: 'myapp',
      APP_LINK_DOMAIN: 'app.myapp.com',
      AUTH_REQUIRED: 'true',
      BIOMETRICS_ENABLED: 'false',
      ENABLE_OFFLINE_PERSISTENCE: 'false',
      LOG_LEVEL: 'error',
      SENTRY_DSN: 'https://public@example.ingest.sentry.io/123',
      FIREBASE_ENABLED: 'true',
    });

    expect(parsed.APP_ENV).toBe('production');
    expect(parsed.APP_NAME).toBe('MyApp');
    expect(parsed.BIOMETRICS_ENABLED).toBe(false);
    expect(parsed.ENABLE_OFFLINE_PERSISTENCE).toBe(false);
    expect(parsed.LOG_LEVEL).toBe('error');
    expect(parsed.FIREBASE_ENABLED).toBe(true);
    expect(() => assertValidProductionEnv(parsed)).not.toThrow();
  });

  it('rejects invalid URLs and deep-link schemes', () => {
    expect(() => parseEnv({ API_BASE_URL: 'not-a-url' })).toThrow();
    expect(() => parseEnv({ DEEP_LINK_SCHEME: 'Invalid_Scheme!' })).toThrow();
    expect(() => parseEnv({ SENTRY_DSN: 'bad-dsn' })).toThrow();
  });

  it('rejects placeholder API_BASE_URL in strict production mode', () => {
    expect(() =>
      parseEnv(
        {
          APP_ENV: 'production',
          API_BASE_URL: PLACEHOLDER_API_BASE_URL,
        },
        { strictProduction: true },
      ),
    ).toThrow(/placeholder/);
  });
});
