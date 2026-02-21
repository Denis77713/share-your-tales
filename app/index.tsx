import { useTheme } from '@shared/hooks/use-theme'
import { useAppSelector } from '@shared/store/store'
import { getStyles } from '@shared/styles/style-app'
import { View } from 'react-native'

export default function Index() {
  const theme = useAppSelector((state) => state.theme)
  const styles = useTheme(getStyles)

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    ></View>
  )
}
