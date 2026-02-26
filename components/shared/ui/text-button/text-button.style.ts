import { AppColorTheme } from '@shared/styles/theme/theme'
import { TYPOGRAPHY } from '@shared/styles/typography'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    textButton: {
      ...TYPOGRAPHY.body_2_medium_16pt,
      textDecorationLine: 'underline',
    },
    container: {
      alignSelf: 'flex-start',
    },
    border: {
      height: 1,
      width: '100%',
    },
    // Text
    textButtonInitial: {
      color: theme.control.textButton.initial,
      textDecorationColor: theme.control.textButton.initial,
    },
    textButtonPressed: {
      color: theme.control.textButton.pressed,
      textDecorationColor: theme.control.textButton.pressed,
    },
    textButtonDisabled: {
      color: theme.control.textButton.disabled,
      textDecorationColor: theme.control.textButton.disabled,
    },
    // Icon
    borderInitial: {
      backgroundColor: theme.control.textButton.initial,
      textDecorationColor: theme.control.textButton.initial,
    },
    borderPressed: {
      backgroundColor: theme.control.textButton.pressed,
      textDecorationColor: theme.control.textButton.pressed,
    },
    borderDisabled: {
      backgroundColor: theme.control.textButton.disabled,
      textDecorationColor: theme.control.textButton.disabled,
    },
  })
}
