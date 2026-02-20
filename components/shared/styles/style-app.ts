import { StyleSheet } from "react-native";
import { AppColorTheme } from "./theme/theme";
import { TYPOGRAPHY } from "./typography";

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.text.textAccent,
      ...TYPOGRAPHY.body_3_medium_14pt,
    },
  });
};
