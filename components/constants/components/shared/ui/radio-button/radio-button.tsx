import { useTheme } from '@shared/hooks/use-theme'
import { useState } from 'react'
import { Pressable, View, ViewProps } from 'react-native'
import { getStyles } from './radio-button.style'

type RadioButtonProps = ViewProps & {}

export const RadioButton: React.FC<RadioButtonProps> = ({
  style,
  ...props
}) => {
  const [checked, setChecked] = useState(false)
  const styles = useTheme(getStyles)

  return (
    <Pressable
      {...props}
      style={[
        styles.radioButton,
        checked
          ? styles.radioButtonChecked
          : styles.radioButtonUnchecked,
        style,
      ]}
      onPress={() => setChecked(true)}
    >
      {checked && <View style={styles.radioButtonIcon}></View>}
    </Pressable>
  )
}
