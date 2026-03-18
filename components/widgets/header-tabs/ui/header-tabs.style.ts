import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 40,
      marginVertical: 20,
      marginHorizontal: 16,
    },
    title: {
      color: theme.text.textPrimary,
      ...TYPOGRAPHY.title_2_Medium_32pt,
    },
  })
}
