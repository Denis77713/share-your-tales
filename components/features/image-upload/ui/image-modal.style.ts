import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: theme.control.datePicker.opacity,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      width: '80%',
      maxWidth: 300,
      borderRadius: 15,
      overflow: 'hidden',
    },
    button: {
      height: 44,
      backgroundColor: 'white',
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      fontSize: 16,
      color: '#007AFF',
      fontWeight: '600',
    },
  })
}
