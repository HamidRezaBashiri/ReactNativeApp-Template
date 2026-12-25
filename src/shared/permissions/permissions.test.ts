import { Alert, Platform } from 'react-native';
import * as RNPermissions from 'react-native-permissions';
import { permissions } from './permissions.native';

describe('permissions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    Object.defineProperty(Platform, 'OS', { value: 'ios', configurable: true });
  });

  it('maps granted notification status on iOS', async () => {
    jest.spyOn(RNPermissions, 'checkNotifications').mockResolvedValueOnce({
      status: RNPermissions.RESULTS.GRANTED,
      settings: {},
    });

    await expect(permissions.check('notifications')).resolves.toBe('granted');
  });

  it('prompts to open settings when permission is blocked', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    jest.spyOn(RNPermissions, 'check').mockResolvedValueOnce(RNPermissions.RESULTS.BLOCKED);

    await expect(permissions.request('camera')).resolves.toBe('blocked');
    expect(alertSpy).toHaveBeenCalled();
  });

  it('opens OS settings cleanly', async () => {
    const openSpy = jest.spyOn(RNPermissions, 'openSettings').mockResolvedValueOnce(undefined);
    await permissions.openSettings();
    expect(openSpy).toHaveBeenCalledTimes(1);
  });
});
