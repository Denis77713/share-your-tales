import { useAppTheme } from '@shared/hooks/use-app-theme'
import { FC, useMemo } from 'react'
import {
  Pressable,
  PressableProps,
  StyleProp,
  Text,
  ViewStyle,
} from 'react-native'
import { Spinner } from '../spinner/spinner'
import { getStyles } from './button.style'

type ButtonProps = PressableProps & {
  text: string
  onPress?: () => void
  disabled?: boolean
  style?: StyleProp<ViewStyle>
  size?: 'small' | 'medium' | 'large'
  isError?: boolean
  isLoading?: boolean
}

export const Button: FC<ButtonProps> = ({
  text,
  onPress,
  disabled,
  style,
  size = 'large',
  isError,
  isLoading,
  ...props
}) => {
  const { theme } = useAppTheme()
  const styles = useMemo(() => getStyles(theme, size), [theme, size])

  const spinnerColor = {
    fill: theme.icon.spinner[size].spinner,
    icon: theme.icon.spinner[size].icon,
  }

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
      {({ pressed }) =>
        isLoading ? (
          <Text>
            <Spinner loaderColor={spinnerColor} />
          </Text>
        ) : (
          <Text
            style={[
              styles.font,
              pressed && !isLoading
                ? styles.textButtonPressed
                : styles.textButtonInitial,
              isError && styles.textButtonError,
              disabled && styles.textButtonDisabled,
            ]}
          >
            {text}
          </Text>
        )
      }
    </Pressable>
  )
}
