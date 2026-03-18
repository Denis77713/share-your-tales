import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: theme.control.datePicker.opacity,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    modalContent: {
      width: '80%',
      maxWidth: 300,
      borderRadius: 15,
      overflow: 'hidden',
      paddingBottom: 70,
    },
    button: {
      height: 44,
      backgroundColor: theme.control.datePicker.bg,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 1,
    },
    text: {
      fontSize: 16,
      color: theme.control.datePicker.top,
      fontWeight: '600',
    },
    textRed: {
      color: theme.control.datePicker.bottom,
    },
    mb: {
      borderBottomEndRadius: 15,
      borderBottomStartRadius: 15,
      marginBottom: 8,
    },
    last: {
      borderRadius: 15,
    },
  })
}
