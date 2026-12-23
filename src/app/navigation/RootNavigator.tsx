import { useMemo } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useUnistyles } from 'react-native-unistyles';
import { TemplateScreen } from '@features/_template';
import { SettingsScreen } from '@features/settings';
import { useDirection } from '@i18n';
import { AppText, Screen } from '@shared/components';
import { linking } from './linking';
import type { AuthStackParamList, MainTabParamList, RootStackParamList } from './types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const MainTabs = createBottomTabNavigator<MainTabParamList>();

function SignInPlaceholderScreen() {
  const { t } = useTranslation('auth');
  return (
    <Screen testID="signin-placeholder-screen">
      <AppText variant="title">{t('signInTitle')}</AppText>
      <AppText variant="body" tone="secondary">
        {t('signInSubtitle')}
      </AppText>
    </Screen>
  );
}

function AuthNavigator() {
  const { t } = useTranslation('navigation');
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen
        name="SignIn"
        component={SignInPlaceholderScreen}
        options={{ title: t('signInScreenTitle') }}
      />
    </AuthStack.Navigator>
  );
}

function MainTabNavigator() {
  const { t } = useTranslation('navigation');
  const { theme } = useUnistyles();

  return (
    <MainTabs.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface.default,
        },
        headerTintColor: theme.colors.text.primary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface.default,
          borderTopColor: theme.colors.border.subtle,
        },
        tabBarActiveTintColor: theme.colors.brand.primary,
        tabBarInactiveTintColor: theme.colors.text.muted,
      }}
    >
      <MainTabs.Screen
        name="HomeTab"
        component={TemplateScreen}
        options={{
          title: t('templateScreenTitle'),
          tabBarLabel: t('homeTab'),
        }}
      />
      <MainTabs.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{
          title: t('settingsScreenTitle'),
          tabBarLabel: t('settingsTab'),
        }}
      />
    </MainTabs.Navigator>
  );
}

export function RootNavigator() {
  const { theme, rt } = useUnistyles();
  const { isRTL } = useDirection();

  const navigationTheme: Theme = useMemo(
    () => ({
      ...DefaultTheme,
      dark: rt.themeName === 'dark',
      colors: {
        ...DefaultTheme.colors,
        primary: theme.colors.brand.primary,
        background: theme.colors.surface.canvas,
        card: theme.colors.surface.default,
        text: theme.colors.text.primary,
        border: theme.colors.border.subtle,
        notification: theme.colors.status.danger,
      },
    }),
    [rt.themeName, theme],
  );

  return (
    <NavigationContainer
      direction={isRTL ? 'rtl' : 'ltr'}
      linking={linking}
      theme={navigationTheme}
    >
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="Main" component={MainTabNavigator} />
        <RootStack.Screen name="Auth" component={AuthNavigator} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
