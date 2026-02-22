import { useAppTheme } from '@shared/index'
import { Button } from '@shared/ui/button/button'
import { InputBase } from '@shared/ui/inputs'
import { View } from 'react-native'

export default function Index() {
  const { themeId, setDark, setLight } = useAppTheme()
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <InputBase
        style={{ marginBottom: 20 }}
        label="asdas"
        errorText="error"
      />
      <Button
        onPress={() => (themeId === 'light' ? setDark() : setLight())}
        size="large"
        text="Переключить тему"
      />
    </View>
  )
}
