import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Linking } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  DefaultTheme,
  NavigationContainer,
  type Theme,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BootSplash from 'react-native-bootsplash';
import { useTranslation } from 'react-i18next';
import { useUnistyles } from 'react-native-unistyles';
import { TemplateScreen } from '@features/_template';
import {
  BiometricLockScreen,
  ForgotPasswordScreen,
  SignInScreen,
  SignUpScreen,
  useAuthStore,
} from '@features/auth';
import { SettingsScreen } from '@features/settings';
import { useDirection } from '@i18n';
import { LoadingState, Screen } from '@shared/components';
import { logger } from '@shared/logging';
import { services } from '@shared/services';
import { linking } from './linking';
import { consumePendingLink } from './pendingLink';
import type { AuthStackParamList, MainTabParamList, RootStackParamList } from './types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const MainTabs = createBottomTabNavigator<MainTabParamList>();

function AuthNavigator() {
  const { t } = useTranslation('navigation');
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen
        name="SignIn"
        options={{ title: t('signInScreenTitle'), headerShown: false }}
      >
        {({ navigation }) => (
          <SignInScreen
            onNavigateSignUp={() => navigation.navigate('SignUp')}
            onNavigateForgotPassword={() => navigation.navigate('ForgotPassword')}
          />
        )}
      </AuthStack.Screen>
      <AuthStack.Screen name="SignUp" options={{ title: t('signUpScreenTitle') }}>
        {({ navigation }) => <SignUpScreen onNavigateSignIn={() => navigation.goBack()} />}
      </AuthStack.Screen>
      <AuthStack.Screen name="ForgotPassword" options={{ title: t('forgotPasswordScreenTitle') }}>
        {({ navigation }) => <ForgotPasswordScreen onNavigateSignIn={() => navigation.goBack()} />}
      </AuthStack.Screen>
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

export interface RootNavigatorProps {
  onReady?: () => void;
}

export function RootNavigator({ onReady }: RootNavigatorProps) {
  const { theme, rt } = useUnistyles();
  const { isRTL } = useDirection();
  const { t } = useTranslation('common');
  const status = useAuthStore((s) => s.status);
  const navigationRef = useNavigationContainerRef<RootStackParamList>();
  const routeNameRef = useRef<string | undefined>(undefined);
  const readyRef = useRef(false);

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

  const hideSplashIfReady = useCallback(() => {
    if (readyRef.current && status !== 'bootstrapping') {
      void BootSplash.hide({ fade: true });
    }
  }, [status]);

  useEffect(() => {
    hideSplashIfReady();
  }, [hideSplashIfReady]);

  useEffect(() => {
    if ((status === 'authenticated' || status === 'guest') && readyRef.current) {
      const pending = consumePendingLink();
      if (pending) {
        void Linking.openURL(pending).catch((error: unknown) => {
          logger.warn('Failed to replay pending deep link', { error: String(error) });
        });
      }
    }
  }, [status]);

  const handleReady = () => {
    readyRef.current = true;
    routeNameRef.current = navigationRef.getCurrentRoute()?.name;
    hideSplashIfReady();
    onReady?.();
  };

  const handleStateChange = () => {
    const previousRouteName = routeNameRef.current;
    const currentRouteName = navigationRef.getCurrentRoute()?.name;
    if (currentRouteName && previousRouteName !== currentRouteName) {
      services.analytics.track('screen_view', { screen: currentRouteName });
      services.errorReporter.addBreadcrumb('navigation', `Navigated to ${currentRouteName}`);
    }
    routeNameRef.current = currentRouteName;
  };

  if (status === 'bootstrapping') {
    return (
      <Screen testID="app-bootstrapping-screen">
        <LoadingState label={t('loading')} />
      </Screen>
    );
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      direction={isRTL ? 'rtl' : 'ltr'}
      linking={linking}
      theme={navigationTheme}
      onReady={handleReady}
      onStateChange={handleStateChange}
    >
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {status === 'authenticated' || status === 'guest' ? (
          <RootStack.Screen name="Main" component={MainTabNavigator} />
        ) : status === 'locked' ? (
          <RootStack.Screen name="BiometricLock" component={BiometricLockScreen} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
