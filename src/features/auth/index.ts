export { performSignOut, useAuthBootstrap } from './hooks/useAuthBootstrap';
export { useForgotPassword } from './hooks/useForgotPassword';
export { createDemoSession, isDemoAuthMode, useSignIn } from './hooks/useSignIn';
export { useSignUp } from './hooks/useSignUp';
export { BiometricLockScreen } from './screens/BiometricLockScreen';
export { ForgotPasswordScreen } from './screens/ForgotPasswordScreen';
export { SignInScreen } from './screens/SignInScreen';
export { SignUpScreen } from './screens/SignUpScreen';
export {
  authenticateWithBiometrics,
  disableBiometricSecret,
  enableBiometricSecret,
  isBiometricsAvailable,
} from './services/biometrics';
export type { BiometricResult } from './services/biometrics';
export { useAuthStore } from './store/useAuthStore';
export type {
  AuthStatus,
  ForgotPasswordInput,
  SignInInput,
  SignUpInput,
} from './types/auth.schema';
