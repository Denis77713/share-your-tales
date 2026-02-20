import { useAppSelector } from "@shared/store/store";
import { AppColorTheme } from "@shared/styles/theme/theme";
import { useMemo } from "react";
import { ImageStyle, TextStyle, ViewStyle } from "react-native";

type NamedStyles<T> = {
  [P in keyof T]: ViewStyle | TextStyle | ImageStyle;
};

export const useTheme = <T extends NamedStyles<T>>(
  styleFunc: (theme: AppColorTheme) => T,
): T => {
  const theme = useAppSelector((state) => state.theme);
  return useMemo(() => styleFunc(theme.color), [theme.color, styleFunc]);
};
