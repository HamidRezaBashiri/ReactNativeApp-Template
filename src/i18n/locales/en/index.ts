import { auth } from './auth';
import { common } from './common';
import { error } from './error';
import { navigation } from './navigation';
import { notifications } from './notifications';
import { permissions } from './permissions';
import { settings } from './settings';

export const en = {
  common,
  auth,
  navigation,
  error,
  notifications,
  permissions,
  settings,
} as const;

export type AppResources = typeof en;
