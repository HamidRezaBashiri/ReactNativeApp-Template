export type AppPermission = 'notifications' | 'camera' | 'photoLibrary' | 'faceId';

export type PermissionStatus = 'granted' | 'denied' | 'blocked' | 'limited' | 'unavailable';

export interface PermissionRationale {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

export interface PermissionsService {
  check(permission: AppPermission): Promise<PermissionStatus>;
  request(permission: AppPermission, rationale?: PermissionRationale): Promise<PermissionStatus>;
  openSettings(): Promise<void>;
}
