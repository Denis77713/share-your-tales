import { AppColorTheme } from '@shared/styles/theme/theme'
import { TYPOGRAPHY } from '@shared/styles/typography'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    textButtonIconLeft: {
      ...TYPOGRAPHY.body_4_regular_18pt,
      marginLeft: 8,
    },
    textButtonIconLeftWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    textButtonIconLeftInitial: {
      color: theme.control.textButtonIconLeft.initial,
    },
    textButtonIconLeftPressed: {
      color: theme.control.textButtonIconLeft.pressed,
    },
    textButtonIconLeftDisabled: {
      color: theme.control.textButtonIconLeft.disabled,
    },
  })
}
