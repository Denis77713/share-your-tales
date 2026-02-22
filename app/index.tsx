import { useAppTheme } from '@shared/index'
import { Button } from '@shared/ui/button/button'
import { View } from 'react-native'

export default function Index() {
  const { setDark, setLight } = useAppTheme()

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Button onPress={() => setLight()} size="large" text="123123" />
    </View>
  )
}
