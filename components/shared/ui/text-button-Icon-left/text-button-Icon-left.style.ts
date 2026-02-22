import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    textButtonIconLeft: {},
    textButtonIconLeftWrapper: {},
    textButtonIconLeftInitial: {
      color: theme.control.textButtonIconLeft.initial,
    },
    textButtonIconLeftLoading: {
      color: theme.control.textButtonIconLeft.loading,
    },
    textButtonIconLeftDisabled: {
      color: theme.control.textButtonIconLeft.disabled,
    },
  })
}
