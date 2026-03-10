import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    container: {
      marginBottom: 62,
      flex: 1,
    },

    scrollContent: {
      paddingTop: 224,
      paddingHorizontal: 16,
      flexGrow: 1,
    },
    lastInputSignUp: {
      paddingBottom: 71,
    },
    lastInputSignIn: {
      paddingBottom: 154,
    },
    bottomTextContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 20,
    },
    bottomText: {
      color: theme.text.textPrimary,
      marginRight: 4,
    },
    title: {
      ...TYPOGRAPHY.title_2_semibold_32pt,
      color: theme.text.title,
      marginBottom: 4,
      marginTop: 'auto',
    },
    description: {
      ...TYPOGRAPHY.body_5_regular_16pt,
      color: theme.text.textPrimary,
      marginBottom: 40,
    },
    button: {
      marginHorizontal: 'auto',
    },
    input: {
      marginBottom: 16,
    },
    error: {
      marginHorizontal: 'auto',
      position: 'absolute',
      bottom: 160,
      left: 0,
      right: 0,
      textAlign: 'center',
    },
  })
}
