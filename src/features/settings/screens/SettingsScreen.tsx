import { useTranslation } from 'react-i18next';
import { useUnistyles } from 'react-native-unistyles';
import type { SupportedLanguage } from '@i18n';
import {
  AppSwitch,
  AppText,
  Badge,
  Card,
  Chip,
  Container,
  Divider,
  ListItem,
  Row,
  Screen,
  Stack,
} from '@shared/components';
import type { AppThemeMode } from '@theme';
import { SettingsSecurityCard } from '../components/SettingsSecurityCard';
import { useSettings } from '../hooks/useSettings';

const THEME_MODES: readonly AppThemeMode[] = ['system', 'light', 'dark'] as const;
const LANGUAGES: readonly SupportedLanguage[] = ['fa', 'en'] as const;

export function SettingsScreen() {
  const { t } = useTranslation('settings');
  const { rt } = useUnistyles();
  const { themeMode, language, isRTL, selectThemeMode, selectLanguage } = useSettings();
  const isDarkActive = themeMode === 'dark' || (themeMode === 'system' && rt.themeName === 'dark');

  const themeLabel = (mode: AppThemeMode): string => {
    if (mode === 'light') {
      return t('themeLight');
    }
    if (mode === 'dark') {
      return t('themeDark');
    }
    return t('themeSystem');
  };

  return (
    <Screen scroll edges={['left', 'right']} testID="settings-screen">
      <Container size="narrow">
        <Stack gap="lg">
          <Stack gap="xs">
            <AppText variant="title">{t('title')}</AppText>
            <AppText variant="body" tone="secondary">
              {t('subtitle')}
            </AppText>
          </Stack>

          <Card>
            <Stack gap="md">
              <AppText variant="label" tone="secondary">
                {t('appearanceSection')}
              </AppText>
              <ListItem
                title={t('darkModeToggle')}
                subtitle={t('darkModeDescription')}
                trailing={
                  <AppSwitch
                    accessibilityLabel={t('darkModeToggle')}
                    value={isDarkActive}
                    onValueChange={(enabled) => selectThemeMode(enabled ? 'dark' : 'light')}
                    testID="settings-dark-switch"
                  />
                }
              />
              <Divider />
              <Row gap="sm" wrap>
                {THEME_MODES.map((mode) => (
                  <Chip
                    key={mode}
                    label={themeLabel(mode)}
                    selected={themeMode === mode}
                    onPress={() => selectThemeMode(mode)}
                    testID={`settings-theme-${mode}`}
                  />
                ))}
              </Row>
            </Stack>
          </Card>

          <Card>
            <Stack gap="md">
              <Row justify="between" align="center">
                <AppText variant="label" tone="secondary">
                  {t('languageSection')}
                </AppText>
                <Badge
                  label={isRTL ? t('directionRtl') : t('directionLtr')}
                  tone={isRTL ? 'brand' : 'info'}
                  testID="settings-direction-badge"
                />
              </Row>
              <Row gap="sm" wrap>
                {LANGUAGES.map((code) => (
                  <Chip
                    key={code}
                    label={code === 'fa' ? t('languagePersian') : t('languageEnglish')}
                    selected={language === code}
                    onPress={() => {
                      void selectLanguage(code);
                    }}
                    testID={`settings-language-${code}`}
                  />
                ))}
              </Row>
              <Divider />
              <AppText variant="caption" tone="secondary">
                {t('restartHint')}
              </AppText>
            </Stack>
          </Card>

          <SettingsSecurityCard />
        </Stack>
      </Container>
    </Screen>
  );
}
