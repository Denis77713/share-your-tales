import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    wrapper: {
      backgroundColor: theme.background.bgPrimary,
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  })
}
