import { useAppTheme } from '@shared/hooks/use-app-theme'
import { useTheme } from '@shared/hooks/use-theme'
import { UseWithIconColor } from '@shared/hooks/use-with-icon-color'
import { FC } from 'react'
import {
  Pressable,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from 'react-native'
import { SvgProps } from 'react-native-svg'
import { getStyles } from './text-button-Icon-left.style'

type TextButtonIconLeftProps = {
  text: string
  icon: React.ReactElement<SvgProps>
  style?: StyleProp<ViewStyle>
  disabled?: boolean
  onPress?: () => void
}
export const TextButtonIconLeft: FC<TextButtonIconLeftProps> = ({
  text,
  icon,
  disabled,
  style,
  onPress,
}) => {
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()

  return (
    <Pressable onPress={onPress} disabled={disabled}>
      {({ pressed }) => {
        const iconColor = pressed
          ? theme.control.textButtonIconLeft.pressed
          : theme.control.textButtonIconLeft.initial

        const coloredIcon = UseWithIconColor(
          icon,
          disabled
            ? theme.control.textButtonIconLeft.disabled
            : iconColor,
          24,
          24,
        )
        const color = pressed
          ? styles.textButtonIconLeftPressed
          : styles.textButtonIconLeftInitial

        return (
          <View style={[styles.textButtonIconLeftWrapper, style]}>
            {coloredIcon}
            <Text
              style={[
                disabled ? styles.textButtonIconLeftDisabled : color,
                styles.textButtonIconLeft,
              ]}
            >
              {text}
            </Text>
          </View>
        )
      }}
    </Pressable>
  )
}
