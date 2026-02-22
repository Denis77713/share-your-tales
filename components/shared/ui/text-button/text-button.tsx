import { useTheme } from '@shared/hooks/use-theme'
import { FC } from 'react'
import { Text } from 'react-native'
import { getStyles } from './text-button.style'

type TextButtonProps = {
  text: string
  disabled?: boolean
  isLoading?: boolean
}
export const TextButton: FC<TextButtonProps> = ({
  text,
  disabled,
  isLoading,
}) => {
  const styles = useTheme(getStyles)

  const style = isLoading
    ? styles.textButtonLoading
    : styles.textButtonInitial

  return (
    <Text style={disabled ? styles.textButtonDisabled : style}>
      {text}
    </Text>
  )
}
