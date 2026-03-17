import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    button: {
      height: 44,
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      backgroundColor: theme.control.datePicker.bg,
    },
    text: {
      ...TYPOGRAPHY.body_2_medium_16pt,
      fontWeight: 500,
    },
    textTop: {
      color: theme.control.datePicker.top,
    },
    textBottom: {
      color: theme.control.datePicker.bottom,
    },
    topButton: {
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
      marginBottom: 1,
    },
    middleButton: {
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
      marginBottom: 1,
    },
    bottomButton: {
      borderBottomLeftRadius: 15,
      borderBottomRightRadius: 15,
    },
    wrapper: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      zIndex: 1000,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.control.datePicker.opacity,
    },
    title: {
      color: theme.control.datePicker.title,
      fontSize: 16,
      fontWeight: '500',
      marginBottom: 20,
    },
  })
}
