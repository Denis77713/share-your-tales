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
    bottomButton: {
      borderBottomLeftRadius: 15,
      borderBottomRightRadius: 15,
    },
    wrapper: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.background.bgPrimary,
      padding: 20,
    },
    opacity: {
      flex: 1,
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
    inner: {
      backgroundColor: theme.control.datePicker.bg,
      borderRadius: 16,
      width: '90%',
      padding: 20,
      alignItems: 'center',
      shadowColor: theme.background.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      position: 'relative',
      marginHorizontal: 16,
    },
    picker: {
      width: '100%',
      height: 200,
      alignSelf: 'center',
      marginHorizontal: 16,
    },
    wrapperButtons: {
      bottom: -100,
      width: '110%',
      position: 'absolute',
    },
  })
}
