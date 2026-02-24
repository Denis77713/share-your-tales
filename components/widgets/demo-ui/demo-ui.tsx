import { Button, useAppTheme } from '@shared/index'
import { Tab } from '@shared/ui/tab'
import { useState } from 'react'

export const DemoUi = () => {
  const { themeId, setDark, setLight } = useAppTheme()
  const [tab, setTab] = useState('left')

  return (
    <>
      <Button isLoading size="large" text="large" />
      <Button isLoading size="small" text="small" />
      <Button isLoading size="medium" text="medium" />
      <Tab
        left="left"
        right="right"
        active={tab}
        setActive={setTab}
      />
      <Button
        onPress={() => (themeId === 'light' ? setDark() : setLight())}
        size="large"
        text="Переключить тему"
      />
    </>
  )
}
