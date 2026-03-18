import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    wrapper: {
      position: 'relative',
      flex: 1,
    },
    createPost: {
      position: 'absolute',
      right: 16,
      bottom: 32,
    },
  })
}
