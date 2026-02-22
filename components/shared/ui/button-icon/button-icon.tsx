import { useAppTheme } from '@shared/hooks/use-app-theme'
import { FC, ReactNode, useMemo } from 'react'
import {
  Pressable,
  PressableProps,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native'
import { Spinner } from '../spinner/spinner'
import { getStyles } from './button-icon.style'

export type loaderColorType = {
  fill: string
  icon: string
}

export type ButtonIconProps = {
  Icon: ReactNode
  IconColor?: string
  IconSize?: number
  IconOnPressColor?: string
  style?: StyleProp<ViewStyle>
  isLoading?: boolean
  loaderSize?: number
  loaderColor?: loaderColorType
  borderRadius?: number
} & PressableProps

export const ButtonIcon: FC<ButtonIconProps> = ({
  Icon,
  IconSize,
  isLoading,
  IconColor,
  IconOnPressColor,
  onPress,
  disabled,
  loaderSize,
  loaderColor,
  style,
  borderRadius,
}) => {
  const { theme } = useAppTheme()
  const styles = useMemo(
    () =>
      getStyles({
        theme,
        borderRadius,
        IconSize,
        IconColor,
        IconOnPressColor,
      }),
    [theme, borderRadius, IconSize, IconColor, IconOnPressColor],
  )

  const styleMain = [
    styles.borderRadius,
    styles.IconSize,
    styles.iconCenter,
  ]

  return (
    <Pressable onPress={onPress} disabled={disabled}>
      {({ pressed }) => (
        <View
          style={[
            style,
            pressed ? styles.IconOnPressColor : styles.IconColor,
            ...styleMain,
          ]}
        >
          {isLoading ? (
            <Spinner size={loaderSize} loaderColor={loaderColor} />
          ) : (
            Icon
          )}
        </View>
      )}
    </Pressable>
  )
}
