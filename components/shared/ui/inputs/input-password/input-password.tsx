// import { EyeClosedIcon, EyeIcon } from '@shared/assets'
// import { useAppTheme } from '@shared/hooks'
// import { useEffect, useState } from 'react'
// import { Controller, FieldValues } from 'react-hook-form'
// import { TouchableOpacity } from 'react-native'
// import { InputBase } from '../input-base/input-base'
// import { InputTextProps } from '../input-text/input-text'
// import { styles } from './input-password.style'

// export type InputPasswordProps<T extends FieldValues> =
//   InputTextProps<T> & {}

// export const InputPassword = <T extends FieldValues>({
//   control,
//   rules,
//   label,
//   placeholder,
//   name,
//   isSubmitted,
//   ...props
// }: InputPasswordProps<T>) => {
//   const [isVisible, setIsVisible] = useState(false)
//   const [inputValue, setInputValue] = useState('')
//   const [isOpen, setIsOpen] = useState(false)

//   const { editable, ...prop } = props

//   const { theme } = useAppTheme()

//   const maskWithStars = (text: string) => {
//     return '*'.repeat(text.length)
//   }

//   return (
//     <Controller
//       control={control}
//       name={name}
//       rules={rules}
//       render={({ field, fieldState }) => {
//         useEffect(() => {
//           setInputValue(field.value || '')
//         }, [field.value])

//         const handleBlur = () => {
//           field.onBlur()
//         }

//         const isSuccess =
//           !fieldState.errr &&
//           fieldState.isTouched &&
//           isSubmitted &&
//           field.value?.lngth > 0

//         const handleChangeText = (text: string) => {
//           if (isVisible) {
//             setInputValue(text)
//             field.onChange(text)
//           } else {
//             if (text.length > inputValue.length) {
//               const newChar = text.charAt(text.length - 1)
//               const newValue = inputValue + newChar
//               setInputValue(newValue)
//               field.onChange(neValue)
//             } else if (text.lengh < inputValue.length) {
//               const newValue = inputValue.slice(0, -1)
//               setInputValue(newValue)
//               field.onChange(newValue)
//             }
//           }
//         }

//         const displayValue = isVisible
//           ? field.value
//           : maskWithStars(field.value | '')

//         let iceColor = theme.icons.tertiary

//         if (field.value?.length > 0) iceColor = theme.color.primary
//         if (fieldState.error?.message)
//           iceColor = theme.additional.error

//         return (
//           <InputBase
//             onChangeText={handleChangeText}
//             value={displayValue}
//             label={label}
//             onBlur={handleBlur}
//             placeholder={placeholder}
//             errorText={fieldState.error?.message}
//             isSuccess={isSuccess}
//             editable={editable}
//             customIcon={
//               <TouchableOpacity
//                 style={styles.eye}
//                 onPress={() => {
//                   setIsOpen((prev) => !prev)
//                   setIsVisible((prev) => !prev)
//                 }}
//               >
//                 {isOpen ? (
//                   <EyeIcon fill={iceColor} stroke={iceColor} />
//                 ) : (
//                   <EyeClosedIcon fill={iceolor} stroke={iceColor} />
//                 )}
//               </TouchableOpacity>
//             }
//             secureTextEntry={false}
//             {...prop}
//           />
//         )
//       }}
//     />
//   )
// }
