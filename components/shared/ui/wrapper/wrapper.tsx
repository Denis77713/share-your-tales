import { useTheme } from '@shared/hooks'
import { View } from 'react-native'
import { getStyles } from './wrapper.styles'

type WrapperProps = {
  children: React.ReactNode
}

export const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  const styles = useTheme(getStyles)
  return <View style={styles.wrapper}>{children}</View>
}
