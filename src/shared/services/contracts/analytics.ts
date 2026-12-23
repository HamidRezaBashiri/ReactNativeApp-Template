export type AnalyticsProperties = Record<string, string | number | boolean | null>;

export interface AnalyticsService {
  readonly providerName: string;
  track(event: string, properties?: AnalyticsProperties): void;
  identify(userId: string, traits?: AnalyticsProperties): void;
  reset(): void;
}
