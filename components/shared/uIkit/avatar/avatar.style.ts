import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (
  theme: AppColorTheme,
  size: 'post' | 'small' | 'medium' | 'large',
) => {
  const avatarSize =
    size === 'post'
      ? 24
      : size === 'small'
        ? 40
        : size === 'medium'
          ? 80
          : 160

  return StyleSheet.create({
    iconColor: {
      backgroundColor: theme.icon.avatar.secondary,
      width: avatarSize,
      height: avatarSize,
      borderRadius: avatarSize / 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
  })
}
