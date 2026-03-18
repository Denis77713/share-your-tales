import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    textContainer: {
      flexDirection: 'row',
      marginTop: 13,
      marginBottom: 52,
    },
    text: {
      color: theme.text.textPrimary,
      ...TYPOGRAPHY.body_5_regular_16pt,
      marginLeft: 6,
    },
  })
}
