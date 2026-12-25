import { Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import {
  disableBiometricSecret,
  enableBiometricSecret,
  isBiometricsAvailable,
  performSignOut,
  useAuthStore,
} from '@features/auth';
import { env } from '@shared/api';
import { AppSwitch, AppText, Button, Card, ListItem, Stack } from '@shared/components';
import { localNotifications } from '@shared/notifications';
import { permissions } from '@shared/permissions';

export function SettingsSecurityCard() {
  const { t } = useTranslation(['auth', 'notifications', 'permissions']);
  const authStatus = useAuthStore((s) => s.status);
  const biometricsEnabled = useAuthStore((s) => s.biometricsEnabled);
  const setBiometricsEnabled = useAuthStore((s) => s.setBiometricsEnabled);

  const handleBiometricToggle = async (next: boolean) => {
    if (!next) {
      await disableBiometricSecret();
      setBiometricsEnabled(false);
      return;
    }
    const available = await isBiometricsAvailable();
    if (!available) {
      Alert.alert(t('auth:biometricTitle'), t('auth:biometricFailed'));
      return;
    }
    const stored = await enableBiometricSecret();
    if (stored) {
      setBiometricsEnabled(true);
    }
  };

  const handleTestNotification = async () => {
    const status = await permissions.request('notifications', {
      title: t('permissions:rationaleTitle'),
      message: t('permissions:notificationsRationale'),
    });
    if (status !== 'granted') {
      return;
    }
    await localNotifications.displayNotification({
      title: t('notifications:testTitle'),
      body: t('notifications:testBody'),
      data: { route: 'settings' },
    });
  };

  return (
    <Card>
      <Stack gap="md">
        <AppText variant="label" tone="secondary">
          {t('auth:securitySection')}
        </AppText>
        {env.BIOMETRICS_ENABLED && authStatus === 'authenticated' ? (
          <ListItem
            title={t('auth:biometricsToggleLabel')}
            subtitle={t('auth:biometricsToggleDescription')}
            trailing={
              <AppSwitch
                accessibilityLabel={t('auth:biometricsToggleLabel')}
                value={biometricsEnabled}
                onValueChange={(next) => {
                  void handleBiometricToggle(next);
                }}
                testID="settings-biometric-switch"
              />
            }
          />
        ) : null}
        <Button
          label={t('notifications:testButton')}
          variant="secondary"
          onPress={() => {
            void handleTestNotification();
          }}
          testID="settings-test-notification"
        />
        {authStatus === 'authenticated' || authStatus === 'guest' ? (
          <Button
            label={t('auth:signOutAction')}
            variant="ghost"
            onPress={() => {
              void performSignOut();
            }}
            testID="settings-signout-button"
          />
        ) : null}
      </Stack>
    </Card>
  );
}
