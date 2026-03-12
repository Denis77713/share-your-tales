import { useTheme } from '@shared/hooks'
import { FC } from 'react'
import { StyleProp, Text, TextProps, TextStyle } from 'react-native'
import { getStyles } from './error-message.style'

type ErrorMessageProps = TextProps & {
  errorText: string
  style?: StyleProp<TextStyle>
}

export const ErrorMessage: FC<ErrorMessageProps> = ({
  errorText,
  style,
  ...props
}) => {
  const styles = useTheme(getStyles)

  return (
    <Text {...props} style={[styles.errorText, style]}>
      {errorText}
    </Text>
  )
}
