import { useCallback, useEffect, useState } from 'react';
import { permissions } from './permissions';
import type { AppPermission, PermissionRationale, PermissionStatus } from './types';

export function usePermission(permission: AppPermission) {
  const [status, setStatus] = useState<PermissionStatus>('denied');
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const next = await permissions.check(permission);
      setStatus(next);
      return next;
    } finally {
      setIsLoading(false);
    }
  }, [permission]);

  const request = useCallback(
    async (rationale?: PermissionRationale) => {
      const next = await permissions.request(permission, rationale);
      setStatus(next);
      return next;
    },
    [permission],
  );

  useEffect(() => {
    let active = true;
    void permissions
      .check(permission)
      .then((next) => {
        if (active) {
          setStatus(next);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [permission]);

  return {
    status,
    isGranted: status === 'granted' || status === 'limited',
    isBlocked: status === 'blocked',
    isLoading,
    refresh,
    request,
    openSettings: permissions.openSettings,
  };
}
