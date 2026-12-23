import { I18nManager } from 'react-native';
import RNRestart from 'react-native-restart';
import { STORAGE_KEYS, storage } from '@shared/storage';
import i18n, { DEFAULT_LANGUAGE, changeAppLanguage, detectInitialLanguage } from './index';
import { applyRTLForLanguage, isLanguageRTL, willDirectionFlip } from './rtl';

describe('rtl and language defaults', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    storage.clearAll();
    Object.defineProperty(I18nManager, 'isRTL', { value: false, configurable: true });
    jest.spyOn(I18nManager, 'allowRTL').mockImplementation(() => {});
    jest.spyOn(I18nManager, 'forceRTL').mockImplementation(() => {});
  });

  it('defaults to Persian (fa) RTL when no preference is stored', () => {
    expect(DEFAULT_LANGUAGE).toBe('fa');
    expect(detectInitialLanguage()).toBe('fa');
  });

  it('identifies Persian as RTL and English as LTR', () => {
    expect(isLanguageRTL('fa')).toBe(true);
    expect(isLanguageRTL('en')).toBe(false);
    expect(willDirectionFlip('fa')).toBe(true);
    expect(willDirectionFlip('en')).toBe(false);
  });

  it('does NOT restart when direction is unchanged', () => {
    const restarted = applyRTLForLanguage('en');
    expect(restarted).toBe(false);
    expect(RNRestart.restart).not.toHaveBeenCalled();
  });

  it('restarts immediately without live i18n mutation when flipping direction', async () => {
    const changeLangSpy = jest.spyOn(i18n, 'changeLanguage');
    const restarted = await changeAppLanguage('fa');

    expect(restarted).toBe(true);
    expect(storage.getString(STORAGE_KEYS.SETTINGS_LANGUAGE)).toBe('fa');
    expect(changeLangSpy).not.toHaveBeenCalled();
    expect(RNRestart.restart).toHaveBeenCalledTimes(1);
  });
});
