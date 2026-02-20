export const colors = {
  grayscale: {
    white: "#ffffff",
    background: "#F4F5F4",
    border: "#DEDEDE",
    placeholder: "#CFCFCF",
    disabled: "#9B9B9B",
    caption: "#696969",
    primaryText: "#303030",
    secondaryText: "#1B1B1B",
    black: "#131313",
  },
  lime: {
    light: "#B8DE64",
    primary: "#87B71F",
    dark: "#618909",
  },
  green: {
    primary: "#75C537",
  },
  red: {
    error: "#C2534C",
  },
};

export type Colors = typeof colors;

export const APP_LIGHT_COLOR_THEME = {
  background: {
    bgPrimary: "#FFFFFF",
    bgSecondary: "#F4F5F4",
    bgTertiary: "#DEDEDE",
    bgOverlay: "rgba(48, 48, 48, 0.8)",
  },
  border: {
    borderDefault: "#87B71F",
    borderAccent: "#131313",
    borderDisabled: "#9B9B9B",
    borderPositive: "#87B71F",
    borderNegative: "#C2534C",
    borderUnderline: "#87B71F",
  },
  text: {
    textPrimary: "#131313",
    textSecondary: "#9B9B9B",
    textTertiary: "#DEDEDE",
    textContrast: "#FFFFFF",
    textOnColor: "#FFFFFF",
    textAccent: "#87B71F",
    textPositive: "#87B71F",
    textNegative: "#C2534C",
    textDisabled: "#696969",
  },
  icon: {
    iconPrimary: "#131313",
    iconSecondary: "#9B9B9B",
    iconTertiary: "#DEDEDE",
    iconContrast: "#FFFFFF",
    iconOnColor: "#FFFFFF",
    iconAccent: "#87B71F",
    iconPositive: "#87B71F",
    iconNegative: "#C2534C",
    iconDisabled: "#696969",
    iconInitial: "#CFCFCF",
  },
  control: {
    primaryInitial: "#87B71F",
    primaryLoading: "#87B71F",
    primaryPressed: "#618909",
    primaryDisabled: "#DEDEDE",
    negativeUniversal: "#C2534C",
    secondaryInitial: "#FFFFFF",
    secondaryLoading: "#FFFFFF",
    secondaryPressed: "#87B71F",
    secondaryDisabled: "#DEDEDE",
    textButtonInitial: "#131313",
    textButtonPressed: "#618909",
    textButtonDisabled: "#DEDEDE",
    textButtonAccentInitial: "#87B71F",
    textButtonAccentPressed: "#618909",
    textButtonAccentDisabled: "#DEDEDE",
  },
};

export const APP_DARK_COLOR_THEME = {
  background: {
    bgPrimary: "#131313",
    bgSecondary: "#1B1B1B",
    bgTertiary: "#303030",
    bgOverlay: "rgba(48, 48, 48, 0.8)",
  },
  border: {
    borderDefault: "#696969",
    borderAccent: "#FFFFFF",
    borderDisabled: "#303030",
    borderPositive: "#87B71F",
    borderNegative: "#C2534C",
    borderUnderline: "#B8DE64",
  },
  text: {
    textPrimary: "#FFFFFF",
    textSecondary: "#9B9B9B",
    textTertiary: "#696969",
    textContrast: "#131313",
    textOnColor: "#FFFFFF",
    textAccent: "#B8DE64",
    textPositive: "#B8DE64",
    textNegative: "#C2534C",
    textDisabled: "#696969",
  },
  icon: {
    iconPrimary: "#FFFFFF",
    iconSecondary: "#DEDEDE",
    iconTertiary: "#696969",
    iconContrast: "#131313",
    iconOnColor: "#FFFFFF",
    iconAccent: "#B8DE64",
    iconPositive: "#B8DE64",
    iconNegative: "#C2534C",
    iconDisabled: "#696969",
    iconInitial: "#303030",
  },
  control: {
    primaryInitial: "#303030",
    primaryLoading: "#303030",
    primaryPressed: "#DEDEDE",
    primaryDisabled: "#131313",
    negativeUniversal: "#FFFFFF",
    secondaryInitial: "#131313",
    secondaryLoading: "#131313",
    secondaryPressed: "#DEDEDE",
    secondaryDisabled: "#131313",
    textButtonInitial: "#FFFFFF",
    textButtonPressed: "#DEDEDE",
    textButtonDisabled: "#696969",
    textButtonAccentInitial: "#DEDEDE",
    textButtonAccentPressed: "#DEDEDE",
    textButtonAccentDisabled: "#696969",
  },
};
export type AppColorTheme = typeof APP_LIGHT_COLOR_THEME;

export interface AppTheme {
  id: string;
  color: AppColorTheme;
}
