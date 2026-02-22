import { useAppTheme, UserIcon } from '@shared/index'
import { Button } from '@shared/ui/button/button'
import { TextButtonIconLeft } from '@shared/ui/text-button-Icon-left/text-button-Icon-left'
import { TextButton } from '@shared/ui/text-button/text-button'
import { View } from 'react-native'

export default function Index() {
  const { theme, themeId, setDark, setLight } = useAppTheme()
  console.log(theme)
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <TextButtonIconLeft text="qweqweqe" icon={<UserIcon />} />
      <TextButton text="qweqweqe" isLoading />
      <Button
        onPress={() => (themeId === 'light' ? setDark() : setLight())}
        size="large"
        text="Переключить тему"
      />
    </View>
  )
}
