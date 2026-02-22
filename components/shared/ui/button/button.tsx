import { useAppTheme } from '@shared/hooks/use-app-theme'
import { FC, useMemo } from 'react'
import {
  Pressable,
  PressableProps,
  StyleProp,
  Text,
  ViewStyle,
} from 'react-native'
import { getStyles } from './button.style'

type ButtonProps = PressableProps & {
  text: string
  onPress?: () => void
  disabled?: boolean
  style?: StyleProp<ViewStyle>
  size?: 'small' | 'medium' | 'large'
  isError?: boolean
}

export const Button: FC<ButtonProps> = ({
  text,
  onPress,
  disabled,
  style,
  size = 'large',
  isError,
  ...props
}) => {
  const { theme } = useAppTheme()
  const styles = useMemo(() => getStyles(theme, size), [theme, size])

  return (
    <Pressable
      {...props}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed ? styles.buttonPressed : styles.buttonInitial,
        disabled && styles.buttonDisabled,
        style,
      ]}
    >
      {({ pressed }) => (
        <Text
          style={[
            styles.font,
            pressed
              ? styles.textButtonPressed
              : styles.textButtonInitial,
            isError && styles.textButtonError,
            disabled && styles.textButtonDisabled,
          ]}
        >
          {text}
        </Text>
      )}
    </Pressable>
  )
}
