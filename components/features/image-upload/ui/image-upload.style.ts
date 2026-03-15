import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStylesImg = (theme: AppColorTheme) => {
  return StyleSheet.create({
    containerWithImage: {
      width: '100%',
      height: 200,
      borderRadius: 24,
      overflow: 'hidden',
      backgroundColor: theme.control.imageUpload.background,
      borderWidth: 3,
      borderColor: theme.control.imageUpload.border,
      borderStyle: 'solid',
    },
    container: {
      width: '100%',
      height: 200,
      borderRadius: 24,
      overflow: 'hidden',
      backgroundColor: theme.control.imageUpload.background,
      borderWidth: 3,
      borderColor: theme.control.imageUpload.border,
      borderStyle: 'dashed',
    },
    image: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    placeholder: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      color: theme.control.imageUpload.text,
      marginTop: 8,
      ...TYPOGRAPHY.body_3_medium_14pt,
    },
    resetButton: {
      position: 'absolute',
      top: 0,
    },
  })
}
