import { useAppTheme } from '@shared/hooks/use-app-theme'
import { View } from 'react-native'

type WrapperProps = {
  children: React.ReactNode
}

export const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  const { theme } = useAppTheme()
  return (
    <View
      style={{
        backgroundColor: theme.background.bgPrimary,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {children}
    </View>
  )
}
