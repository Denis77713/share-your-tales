import { useTheme } from '@shared/hooks/use-theme'
import { Pressable, View, ViewProps } from 'react-native'
import { getStyles } from './radio-button.style'

type RadioButtonProps = ViewProps & {
  checked: boolean
  setChecked: React.Dispatch<React.SetStateAction<boolean>>
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  style,
  checked,
  setChecked,
  ...props
}) => {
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
      onPress={() => setChecked((prev) => !prev)}
    >
      {checked && <View style={styles.radioButtonIcon}></View>}
    </Pressable>
  )
}
