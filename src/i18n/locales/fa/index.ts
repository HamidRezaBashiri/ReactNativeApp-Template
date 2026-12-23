import { auth } from './auth';
import { common } from './common';
import { error } from './error';
import { navigation } from './navigation';
import { settings } from './settings';

export const fa = {
  common,
  auth,
  navigation,
  error,
  settings,
} as const;
