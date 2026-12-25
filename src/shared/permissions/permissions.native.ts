import { Alert, Platform } from 'react-native';
import {
  PERMISSIONS,
  type Permission,
  RESULTS,
  check as rnCheck,
  checkNotifications,
  openSettings as rnOpenSettings,
  request as rnRequest,
  requestNotifications,
} from 'react-native-permissions';
import i18n from '@i18n';
import type {
  AppPermission,
  PermissionRationale,
  PermissionStatus,
  PermissionsService,
} from './types';

function mapStatus(status: string): PermissionStatus {
  switch (status) {
    case RESULTS.GRANTED:
      return 'granted';
    case RESULTS.LIMITED:
      return 'limited';
    case RESULTS.BLOCKED:
      return 'blocked';
    case RESULTS.UNAVAILABLE:
      return 'unavailable';
    case RESULTS.DENIED:
    default:
      return 'denied';
  }
}

function resolveNativePermission(permission: AppPermission): Permission | null {
  if (Platform.OS === 'ios') {
    switch (permission) {
      case 'camera':
        return PERMISSIONS.IOS.CAMERA;
      case 'photoLibrary':
        return PERMISSIONS.IOS.PHOTO_LIBRARY;
      case 'faceId':
        return PERMISSIONS.IOS.FACE_ID;
      case 'notifications':
      default:
        return null;
    }
  }

  if (Platform.OS === 'android') {
    switch (permission) {
      case 'camera':
        return PERMISSIONS.ANDROID.CAMERA;
      case 'photoLibrary':
        return PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
      case 'notifications':
      case 'faceId':
      default:
        return null;
    }
  }

  return null;
}

function confirmRationale(rationale: PermissionRationale): Promise<boolean> {
  return new Promise((resolve) => {
    Alert.alert(rationale.title, rationale.message, [
      {
        text: rationale.cancelLabel ?? i18n.t('common:cancel'),
        style: 'cancel',
        onPress: () => resolve(false),
      },
      {
        text: rationale.confirmLabel ?? i18n.t('common:confirm'),
        onPress: () => resolve(true),
      },
    ]);
  });
}

export function promptOpenSettings(): void {
  Alert.alert(i18n.t('permissions:blockedTitle'), i18n.t('permissions:blockedMessage'), [
    { text: i18n.t('common:cancel'), style: 'cancel' },
    {
      text: i18n.t('permissions:openSettings'),
      onPress: () => {
        void rnOpenSettings();
      },
    },
  ]);
}

export const permissions: PermissionsService = {
  async check(permission) {
    if (permission === 'notifications') {
      const result = await checkNotifications();
      return mapStatus(result.status);
    }

    const nativePermission = resolveNativePermission(permission);
    if (!nativePermission) {
      return permission === 'faceId' && Platform.OS === 'android' ? 'granted' : 'unavailable';
    }

    const status = await rnCheck(nativePermission);
    return mapStatus(status);
  },

  async request(permission, rationale) {
    const current = await this.check(permission);
    if (current === 'granted' || current === 'limited' || current === 'unavailable') {
      return current;
    }
    if (current === 'blocked') {
      promptOpenSettings();
      return 'blocked';
    }

    if (rationale) {
      const accepted = await confirmRationale(rationale);
      if (!accepted) {
        return 'denied';
      }
    }

    if (permission === 'notifications') {
      const result = await requestNotifications(['alert', 'sound', 'badge']);
      return mapStatus(result.status);
    }

    const nativePermission = resolveNativePermission(permission);
    if (!nativePermission) {
      return 'unavailable';
    }

    const next = await rnRequest(nativePermission);
    const mapped = mapStatus(next);
    if (mapped === 'blocked') {
      promptOpenSettings();
    }
    return mapped;
  },

  async openSettings() {
    await rnOpenSettings();
  },
};
