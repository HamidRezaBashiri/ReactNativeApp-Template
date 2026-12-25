import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AppText,
  Button,
  Container,
  FormField,
  type InputRef,
  Screen,
  Stack,
} from '@shared/components';
import { useSignUp } from '../hooks/useSignUp';

export interface SignUpScreenProps {
  onNavigateSignIn?: () => void;
}

export function SignUpScreen({ onNavigateSignIn }: SignUpScreenProps) {
  const { t } = useTranslation(['auth', 'error']);
  const emailRef = useRef<InputRef | null>(null);
  const passwordRef = useRef<InputRef | null>(null);
  const { form, submit, isSubmitting, submitError } = useSignUp();

  return (
    <Screen scroll keyboardAvoiding edges={['left', 'right', 'bottom']} testID="signup-screen">
      <Container size="narrow">
        <Stack gap="lg">
          <Stack gap="xs">
            <AppText variant="display">{t('signUpTitle')}</AppText>
            <AppText variant="body" tone="secondary">
              {t('signUpSubtitle')}
            </AppText>
          </Stack>

          <Stack gap="md">
            <FormField
              control={form.control}
              name="name"
              label={t('nameLabel')}
              placeholder={t('namePlaceholder')}
              autoComplete="name"
              nextInputRef={emailRef}
              testID="signup-name-input"
            />
            <FormField
              control={form.control}
              name="email"
              inputRef={emailRef}
              label={t('emailLabel')}
              placeholder={t('emailPlaceholder')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              nextInputRef={passwordRef}
              testID="signup-email-input"
            />
            <FormField
              control={form.control}
              name="password"
              inputRef={passwordRef}
              label={t('passwordLabel')}
              placeholder={t('passwordPlaceholder')}
              secureTextEntry
              passwordToggle
              autoCapitalize="none"
              autoComplete="new-password"
              onSubmitEditing={() => {
                void submit();
              }}
              testID="signup-password-input"
            />
          </Stack>

          {submitError ? (
            <AppText variant="caption" tone="danger" testID="signup-error">
              {t(submitError.messageKey)}
            </AppText>
          ) : null}

          <Stack gap="sm">
            <Button
              label={t('signUpAction')}
              loading={isSubmitting}
              onPress={() => {
                void submit();
              }}
              testID="signup-submit"
            />
            {onNavigateSignIn ? (
              <Button
                label={t('backToSignInLink')}
                variant="ghost"
                onPress={onNavigateSignIn}
                testID="signup-back-link"
              />
            ) : null}
          </Stack>
        </Stack>
      </Container>
    </Screen>
  );
}
