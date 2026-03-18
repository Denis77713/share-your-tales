import { StyleSheet } from 'react-native'
import { AppColorTheme } from './theme/theme'

export const getStylesBase = (theme: AppColorTheme) => {
  return StyleSheet.create({
    marginBottom: {
      marginBottom: 16,
    },
  })
}
export const getIconStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    iconPlus: {
      backgroundColor: theme.control.button.large.buttonInitial,
    },
  })
}
