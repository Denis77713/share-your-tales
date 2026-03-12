import { CompleteIcon } from '@shared/assets'
import { useAppTheme } from '@shared/hooks/use-app-theme'
import { useTheme } from '@shared/hooks/use-theme'
import { ErrorMessage } from '@shared/ui/error-message/error-message'
import React, { FC, ReactNode, useEffect, useState } from 'react'
import {
  StyleProp,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native'
import { getStyles } from './input-base.styles'

export type InputBaseProps = TextInputProps & {
  label?: string
  errorText?: string
  isSuccess?: boolean
  customIcon?: ReactNode
  styleInput?: StyleProp<TextStyle>
  style?: StyleProp<ViewStyle>
  editable?: boolean
  isIconSuccess?: boolean
  onChangeText?: ((text: string) => void) | undefined
  heightInput?: boolean
}

export const InputBase: FC<InputBaseProps> = ({
  label,
  errorText,
  isSuccess,
  customIcon,
  styleInput,
  style,
  isIconSuccess = true,
  editable = true,
  onChangeText,
  heightInput = true,
  ...props
}) => {
  const { theme } = useAppTheme()
  const styles = useTheme(getStyles)
  let borderAndTextColor = styles.textInputInitial
  if (isSuccess) borderAndTextColor = styles.textInputSuccess
  if (errorText) borderAndTextColor = styles.textInputError

  const [inputStylesState, setInputStylesState] = useState(
    borderAndTextColor,
  )

  useEffect(() => {
    setInputStylesState(borderAndTextColor)
  }, [theme, borderAndTextColor])

  const handleChangeText = (text: string) => {
    if (text.length === 1) {
      setInputStylesState(styles.textInputTyping)
    }
    if (text.length === 0) {
      setInputStylesState(styles.textInputInitial)
    }
    if (onChangeText) {
      onChangeText(text)
    }
  }

  return (
    <View style={[style, styles.wrapper]}>
      {label && <Text style={[styles.label]}>{label}</Text>}
      <View style={styles.positionRelative}>
        <TextInput
          placeholderTextColor={styles.placeholder.color}
          cursorColor={theme.control.inputColor.cursorColor}
          editable={editable}
          style={[
            styles.inputBase,
            heightInput && styles.heightInput,
            inputStylesState,
          ]}
          onChangeText={handleChangeText}
          {...props}
        />
        {isSuccess && isIconSuccess ? (
          <View style={styles.iconCenter}>
            <CompleteIcon fill={styles.textInputSuccess.color} />
          </View>
        ) : (
          customIcon
        )}
      </View>

      {errorText && <ErrorMessage errorText={errorText} />}
    </View>
  )
}
