import { useTheme } from '@shared/hooks/use-theme'
import { Button, useAppTheme } from '@shared/index'
import { getStylesBase } from '@shared/styles/style-app'
import { Checkbox } from '@shared/ui/checkbox/checkbox'
import { RadioButton } from '@shared/ui/radio-button/radio-button'
import { Tab } from '@shared/ui/tab'
import { Avatar } from '@shared/uIkit/avatar/avatar'
import { useState } from 'react'

export const DemoUi = () => {
  const { themeId, setDark, setLight } = useAppTheme()
  const [tab, setTab] = useState('left')
  const stylesBase = useTheme(getStylesBase)

  return (
    <>
      <Avatar isAuth style={stylesBase.marginBottom} size="large" />
      <Avatar style={stylesBase.marginBottom} size="medium" />
      <Avatar style={stylesBase.marginBottom} size="small" />
      <Button
        style={stylesBase.marginBottom}
        isLoading
        size="large"
        text="large"
      />
      <Button
        style={stylesBase.marginBottom}
        isLoading
        size="small"
        text="small"
      />
      <Button
        style={stylesBase.marginBottom}
        isLoading
        size="medium"
        text="medium"
      />
      <Tab
        style={stylesBase.marginBottom}
        left="left"
        right="right"
        active={tab}
        setActive={setTab}
      />
      <Checkbox style={stylesBase.marginBottom} />
      <RadioButton style={stylesBase.marginBottom} />
      <Button
        onPress={() => (themeId === 'light' ? setDark() : setLight())}
        size="large"
        text="Переключить тему"
      />
    </>
  )
}
