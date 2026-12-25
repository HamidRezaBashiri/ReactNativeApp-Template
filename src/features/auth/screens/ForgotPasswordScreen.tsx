import { useTranslation } from 'react-i18next';
import { AppText, Badge, Button, Container, FormField, Screen, Stack } from '@shared/components';
import { useForgotPassword } from '../hooks/useForgotPassword';

export interface ForgotPasswordScreenProps {
  onNavigateSignIn?: () => void;
}

export function ForgotPasswordScreen({ onNavigateSignIn }: ForgotPasswordScreenProps) {
  const { t } = useTranslation(['auth', 'error']);
  const { form, submit, isSubmitting, submitError, isSent } = useForgotPassword();

  return (
    <Screen
      scroll
      keyboardAvoiding
      edges={['left', 'right', 'bottom']}
      testID="forgot-password-screen"
    >
      <Container size="narrow">
        <Stack gap="lg">
          <Stack gap="xs">
            <AppText variant="display">{t('forgotPasswordTitle')}</AppText>
            <AppText variant="body" tone="secondary">
              {t('forgotPasswordSubtitle')}
            </AppText>
          </Stack>

          {isSent ? (
            <Badge label={t('resetSentMessage')} tone="success" testID="forgot-sent-badge" />
          ) : (
            <FormField
              control={form.control}
              name="email"
              label={t('emailLabel')}
              placeholder={t('emailPlaceholder')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              onSubmitEditing={() => {
                void submit();
              }}
              testID="forgot-email-input"
            />
          )}

          {submitError ? (
            <AppText variant="caption" tone="danger" testID="forgot-error">
              {t(submitError.messageKey)}
            </AppText>
          ) : null}

          <Stack gap="sm">
            {!isSent ? (
              <Button
                label={t('sendResetAction')}
                loading={isSubmitting}
                onPress={() => {
                  void submit();
                }}
                testID="forgot-submit"
              />
            ) : null}
            {onNavigateSignIn ? (
              <Button
                label={t('backToSignInLink')}
                variant="ghost"
                onPress={onNavigateSignIn}
                testID="forgot-back-link"
              />
            ) : null}
          </Stack>
        </Stack>
      </Container>
    </Screen>
  );
}
