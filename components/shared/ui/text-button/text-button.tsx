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
  isLoading?: boolean
  style?: StyleProp<ViewStyle>
}
export const TextButton: FC<TextButtonProps> = ({
  text,
  disabled,
  isLoading,
  style,
}) => {
  const styles = useTheme(getStyles)

  return (
    <Pressable>
      {({ pressed }) => (
        <View style={style}>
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
