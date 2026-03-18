import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    image: {
      flex: 1,
      width: '100%',
    },
    container: {
      justifyContent: 'center',
      alignItems: 'center',
    },
  })
}
