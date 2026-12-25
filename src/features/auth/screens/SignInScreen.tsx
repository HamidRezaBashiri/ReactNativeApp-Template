import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AppText,
  Badge,
  Button,
  Container,
  FormField,
  type InputRef,
  Screen,
  Stack,
} from '@shared/components';
import { useSignIn } from '../hooks/useSignIn';

export interface SignInScreenProps {
  onNavigateSignUp?: () => void;
  onNavigateForgotPassword?: () => void;
}

export function SignInScreen({ onNavigateSignUp, onNavigateForgotPassword }: SignInScreenProps) {
  const { t } = useTranslation(['auth', 'error']);
  const passwordRef = useRef<InputRef | null>(null);
  const { form, submit, isSubmitting, submitError, isDemoMode, allowGuest, continueAsGuest } =
    useSignIn();

  return (
    <Screen scroll keyboardAvoiding testID="signin-screen">
      <Container size="narrow">
        <Stack gap="lg">
          <Stack gap="xs">
            <AppText variant="display">{t('auth:signInTitle')}</AppText>
            <AppText variant="body" tone="secondary">
              {t('auth:signInSubtitle')}
            </AppText>
          </Stack>

          {isDemoMode ? (
            <Badge label={t('auth:demoModeHint')} tone="info" testID="signin-demo-badge" />
          ) : null}

          <Stack gap="md">
            <FormField
              control={form.control}
              name="email"
              label={t('auth:emailLabel')}
              placeholder={t('auth:emailPlaceholder')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              nextInputRef={passwordRef}
              testID="signin-email-input"
            />
            <FormField
              control={form.control}
              name="password"
              inputRef={passwordRef}
              label={t('auth:passwordLabel')}
              placeholder={t('auth:passwordPlaceholder')}
              secureTextEntry
              passwordToggle
              autoCapitalize="none"
              autoComplete="password"
              textContentType="password"
              onSubmitEditing={() => {
                void submit();
              }}
              testID="signin-password-input"
            />
          </Stack>

          {submitError ? (
            <AppText variant="caption" tone="danger" testID="signin-error">
              {t(submitError.messageKey)}
            </AppText>
          ) : null}

          <Stack gap="sm">
            <Button
              label={t('auth:signInAction')}
              loading={isSubmitting}
              onPress={() => {
                void submit();
              }}
              testID="signin-submit"
            />
            {onNavigateForgotPassword ? (
              <Button
                label={t('auth:forgotPasswordLink')}
                variant="ghost"
                onPress={onNavigateForgotPassword}
                testID="signin-forgot-link"
              />
            ) : null}
            {onNavigateSignUp ? (
              <Button
                label={t('auth:createAccountLink')}
                variant="secondary"
                onPress={onNavigateSignUp}
                testID="signin-signup-link"
              />
            ) : null}
            {allowGuest ? (
              <Button
                label={t('auth:continueAsGuest')}
                variant="ghost"
                onPress={continueAsGuest}
                testID="signin-guest-button"
              />
            ) : null}
          </Stack>
        </Stack>
      </Container>
    </Screen>
  );
}
