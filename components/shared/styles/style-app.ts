import { StyleSheet } from 'react-native'
import { AppColorTheme } from './theme/theme'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({})
}
export const getIconStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    iconPlus: {
      backgroundColor: theme.control.button.large.buttonInitial,
    },
  })
}
