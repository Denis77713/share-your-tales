import { useAppTheme } from '@shared/hooks/use-app-theme'
import { UseWithIconColor } from '@shared/hooks/use-with-icon-color'
import { FC, useMemo } from 'react'
import {
  Pressable,
  PressableProps,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native'
import { SvgProps } from 'react-native-svg'
import { Spinner } from '../spinner/spinner'
import { getStyles } from './button-icon.style'

export type loaderColorType = {
  fill: string
  icon: string
}

export type ButtonIconProps = {
  Icon: React.ReactElement<SvgProps>
  IconColor?: string
  IconSize?: number
  IconOnPressColor?: string
  IconDisabledColor?: string
  style?: StyleProp<ViewStyle>
  isLoading?: boolean
  loaderSize?: number
  loaderColor?: loaderColorType
  borderRadius?: number
  disabled?: boolean
  InnerIconColor?: string
  InnerIconOnPressColor?: string
  InnerIconDisabledColor?: string
  InnerIconSize?: number
} & PressableProps

export const ButtonIcon: FC<ButtonIconProps> = ({
  Icon,
  IconSize,
  isLoading,
  IconColor,
  IconOnPressColor,
  IconDisabledColor,
  InnerIconColor,
  InnerIconOnPressColor,
  InnerIconDisabledColor,
  InnerIconSize,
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
        IconDisabledColor,
      }),
    [
      theme,
      borderRadius,
      IconSize,
      IconColor,
      IconOnPressColor,
      IconDisabledColor,
    ],
  )

  const styleMain = [
    styles.borderRadius,
    styles.IconSize,
    styles.iconCenter,
  ]

  return (
    <Pressable onPress={onPress} disabled={disabled}>
      {({ pressed }) => {
        let color = pressed ? InnerIconOnPressColor : InnerIconColor

        const coloredIcon =
          InnerIconDisabledColor && color && InnerIconSize
            ? UseWithIconColor(
                Icon,
                disabled ? InnerIconDisabledColor : color,
                InnerIconSize && InnerIconSize,
                InnerIconSize && InnerIconSize,
              )
            : Icon

        return (
          <View
            style={[
              style,
              pressed ? styles.IconOnPressColor : styles.IconColor,
              ...styleMain,
              disabled && styles.IconDisabledColor,
            ]}
          >
            {isLoading ? (
              <Spinner size={loaderSize} loaderColor={loaderColor} />
            ) : (
              coloredIcon
            )}
          </View>
        )
      }}
    </Pressable>
  )
}
