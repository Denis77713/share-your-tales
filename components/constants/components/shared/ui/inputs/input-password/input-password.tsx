import { EyeIsClosedIcon, EyeIsOpenIcon } from '@shared/assets'
import { useAppTheme } from '@shared/hooks/use-app-theme'
import { useState } from 'react'
import { Controller, FieldValues } from 'react-hook-form'
import { TouchableOpacity } from 'react-native'
import { InputBase } from '../input-base/input-base'
import { InputTextProps } from '../input-text/input-text'
import { styles } from './input-password.style'

export type InputPasswordProps<T extends FieldValues> =
  InputTextProps<T> & {
    isValid?: boolean
  }

export const InputPassword = <T extends FieldValues>({
  control,
  rules,
  label,
  placeholder,
  name,
  isSubmitted,
  isValid,
  ...props
}: InputPasswordProps<T>) => {
  const [isVisible, setIsVisible] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const { editable, ...prop } = props

  const { theme } = useAppTheme()

  const maskWithStars = (text: string) => {
    return '*'.repeat(text.length)
  }

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {
        const handleBlur = () => {
          field.onBlur()
        }

        const isSuccess =
          !fieldState.error &&
          fieldState.isTouched &&
          isSubmitted &&
          field.value?.length > 0

        const handleChangeText = (text: string) => {
          if (isVisible) {
            setInputValue(text)
            field.onChange(text)
          } else {
            if (text.length > inputValue.length) {
              const newChar = text.charAt(text.length - 1)
              const newValue = inputValue + newChar
              setInputValue(newValue)
              field.onChange(newValue)
            } else if (text.length < inputValue.length) {
              const newValue = inputValue.slice(0, -1)
              setInputValue(newValue)
              field.onChange(newValue)
            }
          }
        }

        const displayValue = isVisible
          ? field.value
          : maskWithStars(field.value || '')

        let iceColor = theme.icon.eyeIcon.initial

        if (field.value?.length > 0)
          iceColor = theme.icon.eyeIcon.typing
        if (fieldState.error?.message && field.value?.length > 0)
          iceColor = theme.icon.eyeIcon.error
        if (isValid) iceColor = theme.icon.eyeIcon.success

        return (
          <InputBase
            onChangeText={handleChangeText}
            value={displayValue}
            label={label}
            onBlur={handleBlur}
            placeholder={placeholder}
            errorText={fieldState.error?.message}
            isSuccess={isSuccess}
            editable={editable}
            customIcon={
              <TouchableOpacity
                style={styles.eye}
                onPress={() => {
                  setIsOpen((prev) => !prev)
                  setIsVisible((prev) => !prev)
                }}
              >
                {isOpen ? (
                  <EyeIsOpenIcon fill={iceColor} stroke={iceColor} />
                ) : (
                  <EyeIsClosedIcon
                    fill={iceColor}
                    stroke={iceColor}
                  />
                )}
              </TouchableOpacity>
            }
            secureTextEntry={false}
            {...prop}
          />
        )
      }}
    />
  )
}
