import { auth } from './auth';
import { common } from './common';
import { error } from './error';
import { navigation } from './navigation';
import { settings } from './settings';

export const en = {
  common,
  auth,
  navigation,
  error,
  settings,
} as const;

export type AppResources = typeof en;
