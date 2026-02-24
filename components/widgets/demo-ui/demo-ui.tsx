import { Button, useAppTheme } from '@shared/index'

export const DemoUi = () => {
  const { themeId, setDark, setLight } = useAppTheme()

  return (
    <>
      <Button isLoading size="large" text="large" />
      <Button isLoading size="small" text="small" />
      <Button isLoading size="medium" text="medium" />
      <Button
        onPress={() => (themeId === 'light' ? setDark() : setLight())}
        size="large"
        text="Переключить тему"
      />
    </>
  )
}
