import { CompleteIcon } from '@shared/assets'
import { useAppTheme } from '@shared/hooks/use-app-theme'
import { useTheme } from '@shared/hooks/use-theme'
import { FC, useState } from 'react'
import { Pressable, ViewProps } from 'react-native'
import { getStyles } from './checkbox.style'

type CheckboxProps = ViewProps & {}

export const Checkbox: FC<CheckboxProps> = ({ style, ...props }) => {
  const [checked, setChecked] = useState(false)
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()

  return (
    <Pressable
      {...props}
      style={[
        styles.checkbox,
        checked ? styles.checkboxChecked : styles.checkboxUnchecked,
        style,
      ]}
      onPress={() => setChecked((prev) => !prev)}
    >
      {checked && (
        <CompleteIcon
          width={16}
          height={16}
          fill={theme.control.checkbox.checked.icon}
        />
      )}
    </Pressable>
  )
}
