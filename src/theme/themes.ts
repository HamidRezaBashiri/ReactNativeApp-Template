import { layout } from './breakpoints';
import {
  borderWidth,
  controlHeight,
  hitSlop,
  iconSize,
  opacity,
  palette,
  radii,
  shadows,
  spacing,
  typography,
  zIndex,
} from './tokens';

const sharedTheme = {
  spacing,
  radii,
  borderWidth,
  controlHeight,
  opacity,
  iconSize,
  hitSlop,
  typography,
  shadows,
  zIndex,
  layout,
} as const;

export const lightTheme = {
  ...sharedTheme,
  colors: {
    surface: {
      canvas: palette.slate50,
      default: palette.white,
      subtle: palette.slate100,
      elevated: palette.white,
      inverse: palette.slate900,
      overlay: 'rgba(15, 23, 42, 0.45)',
    },
    text: {
      primary: palette.slate900,
      secondary: palette.slate600,
      muted: palette.slate400,
      inverse: palette.white,
      brand: palette.indigo600,
    },
    brand: {
      primary: palette.indigo600,
      primaryPressed: palette.indigo700,
      soft: palette.indigo50,
      onPrimary: palette.white,
    },
    border: {
      subtle: palette.slate200,
      default: palette.slate300,
      focus: palette.indigo500,
      danger: palette.rose500,
    },
    control: {
      trackOff: palette.slate300,
      trackOn: palette.indigo600,
      thumb: palette.white,
      ripple: palette.slate200,
    },
    status: {
      success: palette.emerald600,
      successSoft: palette.emerald50,
      warning: palette.amber600,
      warningSoft: palette.amber50,
      danger: palette.rose600,
      dangerSoft: palette.rose50,
      info: palette.sky600,
      infoSoft: palette.sky50,
    },
  },
} as const;

export const darkTheme = {
  ...sharedTheme,
  colors: {
    surface: {
      canvas: palette.slate950,
      default: palette.slate900,
      subtle: palette.slate800,
      elevated: palette.slate800,
      inverse: palette.white,
      overlay: 'rgba(2, 6, 23, 0.65)',
    },
    text: {
      primary: palette.slate50,
      secondary: palette.slate300,
      muted: palette.slate500,
      inverse: palette.slate950,
      brand: palette.indigo400,
    },
    brand: {
      primary: palette.indigo500,
      primaryPressed: palette.indigo400,
      soft: palette.indigo950,
      onPrimary: palette.white,
    },
    border: {
      subtle: palette.slate800,
      default: palette.slate700,
      focus: palette.indigo400,
      danger: palette.rose500,
    },
    control: {
      trackOff: palette.slate700,
      trackOn: palette.indigo500,
      thumb: palette.slate50,
      ripple: palette.slate700,
    },
    status: {
      success: palette.emerald500,
      successSoft: palette.emerald950,
      warning: palette.amber500,
      warningSoft: palette.amber950,
      danger: palette.rose500,
      dangerSoft: palette.rose950,
      info: palette.sky500,
      infoSoft: palette.sky950,
    },
  },
} as const;

export const appThemes = {
  light: lightTheme,
  dark: darkTheme,
};

export type AppThemeMode = 'system' | 'light' | 'dark';
