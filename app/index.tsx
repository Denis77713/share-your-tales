import { Button, useAppTheme } from '@shared/index'
import { Wrapper } from '@shared/ui/wrapper/wrapper'
import { TestFrom } from '@widgets/test-form/ui/test-from'

export default function Index() {
  const { themeId, setDark, setLight } = useAppTheme()
  return (
    <Wrapper>
      <TestFrom />
      <Button
        onPress={() => (themeId === 'light' ? setDark() : setLight())}
        size="large"
        text="Переключить тему"
      />
    </Wrapper>
  )
}
