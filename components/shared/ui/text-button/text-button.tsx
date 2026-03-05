import { useTheme } from '@shared/hooks/use-theme'
import { FC } from 'react'
import {
  Pressable,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from 'react-native'
import { getStyles } from './text-button.style'

type TextButtonProps = {
  text: string
  disabled?: boolean
  style?: StyleProp<ViewStyle>
  onPress?: () => void
}
export const TextButton: FC<TextButtonProps> = ({
  text,
  disabled,
  style,
  onPress,
}) => {
  const styles = useTheme(getStyles)

  return (
    <Pressable onPress={onPress} disabled={disabled}>
      {({ pressed }) => (
        <View style={[styles.container, style]}>
          <Text
            style={[
              pressed
                ? styles.textButtonPressed
                : styles.textButtonInitial,
              styles.textButton,
              disabled && styles.textButtonDisabled,
            ]}
          >
            {text}
          </Text>
          <View
            style={[
              pressed ? styles.borderPressed : styles.borderInitial,
              styles.border,
              disabled && styles.borderDisabled,
            ]}
          ></View>
        </View>
      )}
    </Pressable>
  )
}
