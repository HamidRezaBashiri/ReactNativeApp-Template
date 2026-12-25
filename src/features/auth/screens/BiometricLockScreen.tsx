import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppText, Button, Container, Screen, Stack } from '@shared/components';
import { performSignOut } from '../hooks/useAuthBootstrap';
import { authenticateWithBiometrics } from '../services/biometrics';
import { useAuthStore } from '../store/useAuthStore';

export function BiometricLockScreen() {
  const { t } = useTranslation('auth');
  const setStatus = useAuthStore((s) => s.setStatus);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPrompting, setIsPrompting] = useState(false);

  const handleUnlock = useCallback(async () => {
    setIsPrompting(true);
    setErrorMessage(null);
    try {
      const result = await authenticateWithBiometrics(t('biometricPrompt'));
      if (result.success) {
        setStatus('authenticated');
        return;
      }
      if (result.invalidated) {
        await performSignOut();
        return;
      }
      if (!result.cancelled) {
        setErrorMessage(t('biometricFailed'));
      }
    } finally {
      setIsPrompting(false);
    }
  }, [setStatus, t]);

  return (
    <Screen testID="biometric-lock-screen">
      <Container size="narrow">
        <Stack gap="lg">
          <Stack gap="xs">
            <AppText variant="display">{t('biometricTitle')}</AppText>
            <AppText variant="body" tone="secondary">
              {t('biometricSubtitle')}
            </AppText>
          </Stack>

          {errorMessage ? (
            <AppText variant="caption" tone="danger" testID="biometric-error">
              {errorMessage}
            </AppText>
          ) : null}

          <Stack gap="sm">
            <Button
              label={t('biometricUnlockAction')}
              loading={isPrompting}
              onPress={() => {
                void handleUnlock();
              }}
              testID="biometric-unlock-button"
            />
            <Button
              label={t('biometricUsePassword')}
              variant="ghost"
              onPress={() => {
                void performSignOut();
              }}
              testID="biometric-signout-button"
            />
          </Stack>
        </Stack>
      </Container>
    </Screen>
  );
}
