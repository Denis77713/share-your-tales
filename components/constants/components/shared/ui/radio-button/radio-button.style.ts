import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    radioButton: {
      width: 20,
      height: 20,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioButtonIcon: {
      width: 8,
      height: 8,
      borderRadius: 26,
      backgroundColor: theme.control.checkbox.checked.icon,
    },
    radioButtonChecked: {
      backgroundColor: theme.control.checkbox.checked.backgroundColor,
      borderColor: theme.control.checkbox.checked.border,
      borderWidth: 0,
    },
    radioButtonUnchecked: {
      backgroundColor:
        theme.control.checkbox.unchecked.backgroundColor,
      borderColor: theme.control.checkbox.unchecked.border,
      borderWidth: 1,
    },
  })
}
