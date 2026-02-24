import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: 4,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxChecked: {
      backgroundColor: theme.control.checkbox.checked.backgroundColor,
      borderColor: theme.control.checkbox.checked.border,
      borderWidth: 0,
    },
    checkboxUnchecked: {
      backgroundColor:
        theme.control.checkbox.unchecked.backgroundColor,
      borderColor: theme.control.checkbox.unchecked.border,
      borderWidth: 1,
    },
  })
}
