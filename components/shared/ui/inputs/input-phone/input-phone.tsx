import { useAppTheme, useTheme } from '@shared/hooks'
import { ErrorMessage } from '@shared/ui/error-message/error-message'
import { useEffect, useState } from 'react'
import {
  Control,
  Controller,
  FieldValues,
  Path,
} from 'react-hook-form'
import { Text, View } from 'react-native'
import MaskInput from 'react-native-mask-input'
import { getStyles } from '../input-base/input-base.styles'

const PHONE_MASK = [
  '+',
  '7',
  ' ',
  '(',
  /\d/,
  /\d/,
  /\d/,
  ')',
  ' ',
  /\d/,
  /\d/,
  /\d/,
  '-',
  /\d/,
  /\d/,
  '-',
  /\d/,
  /\d/,
]

interface PhoneInputProps<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  label: string
  placeholder?: string
}

export const PhoneInput = <T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
}: PhoneInputProps<T>) => {
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()
  let borderAndTextColor = styles.textInputInitial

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
  }

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, value },
        fieldState: { error },
      }) => (
        <View style={[styles.wrapper]}>
          {label && <Text style={[styles.label]}>{label}</Text>}
          <View style={styles.positionRelative}>
            <MaskInput
              style={[styles.inputBase, inputStylesState]}
              value={value}
              onChangeText={(masked, unmasked) => {
                onChange(unmasked)
                handleChangeText(value)
              }}
              mask={PHONE_MASK}
              placeholder={placeholder || '+7 (999) 000-00-00'}
              keyboardType="numeric"
            />
            {error && (
              <ErrorMessage errorText={String(error.message)} />
            )}
          </View>
        </View>
      )}
    />
  )
}
