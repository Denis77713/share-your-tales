import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStylesImg = (theme: AppColorTheme) => {
  return StyleSheet.create({
    containerWithImage: {
      width: 160,
      height: 160,
      borderRadius: 80,
      margin: 'auto',
      overflow: 'hidden',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 32,
      marginTop: 12,
    },
    container: {
      position: 'relative',
      width: 170,
      height: 170,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      margin: 'auto',
      marginBottom: 32,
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
    iconPhotoCameraIcon: {
      position: 'absolute',
      bottom: 10,
      right: 10,
      width: 38,
      height: 38,
      zIndex: 100,
      borderRadius: 100,
      backgroundColor: theme.icon.photoCamera.ellipse,
      justifyContent: 'center',
      alignItems: 'center',
    },
  })
}

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    wrapper: {},
    title: {
      ...TYPOGRAPHY.body_2_bold_16pt,
      fontWeight: 700,
      marginBottom: 16,
      color: theme.text.textPrimary,
    },
    section: {
      marginBottom: 32,
    },
    genderText: {
      color: theme.text.textPrimary,
      marginLeft: 8,
    },
    gender: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    mb: {
      marginBottom: 16,
    },
    container: {
      marginBottom: 62,
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 16,
      flexGrow: 1,
    },
  })
}
