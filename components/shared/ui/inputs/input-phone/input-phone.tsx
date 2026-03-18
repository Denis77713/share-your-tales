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
  isSubmitted?: boolean
}

export const PhoneInput = <T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  isSubmitted,
}: PhoneInputProps<T>) => {
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()
  const [inputStylesState, setInputStylesState] = useState(
    styles.textInputInitial,
  )

  useEffect(() => {
    setInputStylesState(styles.textInputInitial)
  }, [theme])

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const isSuccess =
          !fieldState.error &&
          fieldState.isTouched &&
          isSubmitted &&
          field.value?.length > 0

        const handleBlur = () => {
          field.onBlur()
          if (field.value?.length === 0) {
            setInputStylesState(styles.textInputInitial)
          }
        }
        const handleChangeText = (
          masked: string,
          unmasked: string,
        ) => {
          field.onChange(unmasked)
          if (unmasked.length > 0) {
            setInputStylesState(styles.textInputTyping)
          } else {
            setInputStylesState(styles.textInputInitial)
          }
        }

        return (
          <View style={[styles.wrapper]}>
            {label && <Text style={[styles.label]}>{label}</Text>}
            <View style={styles.positionRelative}>
              <MaskInput
                placeholderTextColor={styles.placeholder.color}
                style={[
                  styles.inputBase,
                  fieldState.error?.message
                    ? styles.textInputError
                    : inputStylesState,
                ]}
                value={field.value}
                onChangeText={handleChangeText}
                onBlur={handleBlur}
                mask={PHONE_MASK}
                placeholder={placeholder || '+7 (999) 000-00-00'}
                keyboardType="numeric"
              />
              {fieldState.error && (
                <ErrorMessage
                  errorText={String(fieldState.error.message)}
                />
              )}
            </View>
          </View>
        )
      }}
    />
  )
}
