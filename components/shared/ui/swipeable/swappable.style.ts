import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    cardContainer: {
      position: 'relative',
      overflow: 'hidden',
      marginBottom: 4,
    },
    card: {
      elevation: 2,
    },
    deleteIcon: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: 80,
      backgroundColor: theme.control.delete.color,
      justifyContent: 'center',
      alignItems: 'center',
    },
    deleteText: {
      color: theme.text.contrast,
      fontWeight: 'bold',
    },
    text: {
      color: theme.control.delete.text,
      ...TYPOGRAPHY.body_3_medium_14pt,
    },
  })
}
