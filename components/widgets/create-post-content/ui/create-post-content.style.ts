import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    wrapper: {
      justifyContent: 'center',
      paddingHorizontal: 16,
    },
    imgWrapper: {
      marginBottom: 24,
    },
    inputTop: {
      marginBottom: 20,
    },
    inputBottom: {
      marginBottom: 52,
    },
    error: {
      marginBottom: 30,
      marginHorizontal: 'auto',
    },
    container: {
      marginBottom: 62,
      flex: 1,
    },

    scrollContent: {
      paddingTop: 28,
      paddingHorizontal: 16,
      flexGrow: 1,
    },
  })
}
