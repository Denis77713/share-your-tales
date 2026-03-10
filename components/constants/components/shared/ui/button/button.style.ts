import { AppColorTheme } from '@shared/styles/theme/theme'
import { TYPOGRAPHY } from '@shared/styles/typography'
import { StyleSheet } from 'react-native'

export const getStyles = (
  theme: AppColorTheme,
  size: 'small' | 'medium' | 'large',
) => {
  const buttonTheme =
    size === 'small'
      ? theme.control.button.small
      : size === 'medium'
        ? theme.control.button.medium
        : theme.control.button.large

  const textTheme =
    size === 'small'
      ? theme.text.textButton.small
      : size === 'medium'
        ? theme.text.textButton.medium
        : theme.text.textButton.large

  return StyleSheet.create({
    button: {
      width: size === 'small' ? 148 : 343,
      height: 56,
      borderRadius: 21,
      justifyContent: 'center',
      alignItems: 'center',
    },
    font: {
      ...TYPOGRAPHY.body_2_medium_16pt,
    },
    buttonInitial: {
      backgroundColor: buttonTheme.buttonInitial,
    },
    buttonPressed: {
      backgroundColor: buttonTheme.buttonPressed,
    },
    buttonDisabled: {
      backgroundColor: buttonTheme.buttonDisabled,
    },
    textButtonInitial: {
      color: textTheme.textButtonInitial,
    },
    textButtonPressed: {
      color: textTheme.textButtonPressed,
    },
    textButtonDisabled: {
      color: textTheme.textButtonDisabled,
    },
    textButtonError: {
      color: textTheme.textButtonError,
    },
  })
}
