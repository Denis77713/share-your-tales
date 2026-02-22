import { useAppTheme } from '@shared/hooks/use-app-theme'
import { useTheme } from '@shared/hooks/use-theme'
import { UseWithIconColor } from '@shared/hooks/use-with-icon-color'
import { FC } from 'react'
import { Text, View } from 'react-native'
import { SvgProps } from 'react-native-svg'
import { getStyles } from './text-button-Icon-left.style'

type TextButtonIconLeftProps = {
  text: string
  icon: React.ReactElement<SvgProps>
  disabled?: boolean
  isLoading?: boolean
}
export const TextButtonIconLeft: FC<TextButtonIconLeftProps> = ({
  text,
  icon,
  disabled,
  isLoading,
}) => {
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()

  const textColor = [
    isLoading
      ? styles.textButtonIconLeftLoading
      : styles.textButtonIconLeftInitial,
    disabled && styles.textButtonIconLeftDisabled,
  ]

  const iconColor = isLoading
    ? theme.control.textButtonIconLeft.loading
    : theme.control.textButtonIconLeft.initial

  const coloredIcon = UseWithIconColor(
    icon,
    disabled ? theme.control.textButtonIconLeft.disabled : iconColor,
    24,
    24,
  )

  return (
    <View style={styles.textButtonIconLeftWrapper}>
      {coloredIcon}
      <Text style={[styles.textButtonIconLeft, ...textColor]}>
        {text}
      </Text>
    </View>
  )
}
