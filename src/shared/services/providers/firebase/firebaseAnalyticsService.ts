import type { AnalyticsService } from '../../contracts';

export function createFirebaseAnalyticsService(): AnalyticsService {
  return {
    providerName: 'firebase',
    track(_event, _properties) {
      // Wire @react-native-firebase/analytics logEvent here when enabled.
    },
    identify(_userId, _traits) {
      // Wire setUserId / setUserProperties here when enabled.
    },
    reset() {
      // Wire resetAnalyticsData here when enabled.
    },
  };
}
