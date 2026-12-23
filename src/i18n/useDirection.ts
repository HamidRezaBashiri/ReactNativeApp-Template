import { useMemo } from 'react';
import { I18nManager } from 'react-native';

export interface DirectionInfo {
  isRTL: boolean;
  writingDirection: 'rtl' | 'ltr';
  chevronScaleX: 1 | -1;
}

/**
 * Returns the active native layout direction.
 * Uses I18nManager.isRTL as the single source of truth so JS layout and native
 * navigation/controls never disagree during language transitions.
 */
export function useDirection(): DirectionInfo {
  const isRTL = I18nManager.isRTL;

  return useMemo(
    () => ({
      isRTL,
      writingDirection: isRTL ? 'rtl' : 'ltr',
      chevronScaleX: isRTL ? -1 : 1,
    }),
    [isRTL],
  );
}
