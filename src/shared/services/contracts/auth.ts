export interface AuthUser {
  id: string;
  email: string;
  displayName?: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken?: string;
  user: AuthUser;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface AuthService {
  readonly providerName: string;
  signIn(credentials: SignInCredentials): Promise<AuthSession>;
  signOut(): Promise<void>;
  getSession(): Promise<AuthSession | null>;
  refreshSession(): Promise<AuthSession | null>;
}
