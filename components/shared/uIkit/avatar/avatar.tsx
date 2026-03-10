import { UserIcon } from '@shared/assets'
import { useAppTheme } from '@shared/hooks/use-app-theme'
import { Image } from 'expo-image'
import { useMemo } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { getStyles } from './avatar.style'

type AvatarProps = {
  size: 'post' | 'small' | 'medium' | 'large'
  isAuth?: boolean
  style?: StyleProp<ViewStyle>
}

export const Avatar: React.FC<AvatarProps> = ({
  size,
  style,
  isAuth = false,
}) => {
  const { theme } = useAppTheme()
  const styles = useMemo(() => getStyles(theme, size), [theme, size])

  return (
    <View style={[styles.iconColor, style]}>
      {isAuth ? (
        <Image
          style={styles.iconColor}
          source={require('./img/avatar.png')}
          contentFit="cover"
          transition={1000}
        />
      ) : (
        <UserIcon
          stroke={theme.icon.avatar.icon}
          fill={theme.icon.avatar.icon}
          width={
            size === 'post'
              ? 10
              : size === 'small'
                ? 16
                : size === 'medium'
                  ? 40
                  : 63
          }
          height={
            size === 'post'
              ? 12
              : size === 'small'
                ? 20
                : size === 'medium'
                  ? 32
                  : 80
          }
        />
      )}
    </View>
  )
}
