import { AppColorTheme } from '@shared/styles/theme/theme'
import { TYPOGRAPHY } from '@shared/styles/typography'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    textButton: {
      ...TYPOGRAPHY.body_2_medium_16pt,
      textDecorationLine: 'underline',
    },
    textButtonInitial: {
      color: theme.control.textButton.initial,
      textDecorationColor: theme.control.textButton.initial,
    },
    textButtonLoading: {
      color: theme.control.textButton.loading,
      textDecorationColor: theme.control.textButton.loading,
    },
    textButtonDisabled: {
      color: theme.control.textButton.disabled,
      textDecorationColor: theme.control.textButton.disabled,
    },
  })
}
