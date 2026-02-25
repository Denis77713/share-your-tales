import { AppColorTheme } from '@shared/styles/theme/theme'
import { TYPOGRAPHY } from '@shared/styles/typography'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    inputBase: {
      marginBottom: 10,
      width: '100%',
      ...TYPOGRAPHY.body_5_regular_16pt,
      height: 49,
    },
    wrapper: {
      width: '100%',
    },
    iconCenter: {
      position: 'absolute',
      top: 4,
      bottom: 4,
      right: 4,
    },
    errorText: {
      color: theme.control.inputColor.error,
    },
    positionRelative: {
      position: 'relative',
    },
    textInputInitial: {
      color: theme.control.inputColor.initial,
      borderBottomWidth: 1,
      borderBottomColor: theme.control.inputColor.initial,
    },
    textInputTyping: {
      color: theme.control.inputColor.typing,
      borderBottomWidth: 1,
      borderBottomColor: theme.control.inputColor.typing,
    },
    textInputSuccess: {
      color: theme.control.inputColor.success,
      borderBottomWidth: 1,
      borderBottomColor: theme.control.inputColor.success,
    },
    textInputError: {
      color: theme.control.inputColor.error,
      borderBottomWidth: 1,
      borderBottomColor: theme.control.inputColor.error,
    },
    textInputDisabled: {
      color: theme.control.inputColor.disabled,
      borderBottomWidth: 1,
      borderBottomColor: theme.control.inputColor.disabled,
    },
    label: {
      color: theme.control.inputColor.label,
      ...TYPOGRAPHY.headline_2_semibold_14pt,
    },
    placeholder: {
      ...TYPOGRAPHY.body_5_regular_16pt,
      color: theme.control.inputColor.placeholder,
    },
  })
}
