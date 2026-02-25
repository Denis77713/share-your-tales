import { useTheme } from '@shared/hooks/use-theme'
import {
  Button,
  ButtonIcon,
  PlusIcon,
  useAppTheme,
  UserIcon,
} from '@shared/index'
import { getStylesBase } from '@shared/styles/style-app'
import { Checkbox } from '@shared/ui/checkbox/checkbox'
import { RadioButton } from '@shared/ui/radio-button/radio-button'
import { Tab } from '@shared/ui/tab'
import { TextButtonIconLeft } from '@shared/ui/text-button-Icon-left/text-button-Icon-left'
import { TextButton } from '@shared/ui/text-button/text-button'
import { Avatar } from '@shared/uIkit/avatar/avatar'
import { useState } from 'react'

export const DemoUi = () => {
  const { theme, themeId, setDark, setLight } = useAppTheme()
  const [tab, setTab] = useState('left')
  const stylesBase = useTheme(getStylesBase)

  return (
    <>
      <Avatar isAuth style={stylesBase.marginBottom} size="large" />
      <Avatar style={stylesBase.marginBottom} size="medium" />
      <Avatar style={stylesBase.marginBottom} size="small" />
      <TextButton
        style={stylesBase.marginBottom}
        text="text button"
      />
      <TextButtonIconLeft
        style={stylesBase.marginBottom}
        icon={<UserIcon />}
        text="icon text"
      />
      <ButtonIcon
        style={stylesBase.marginBottom}
        IconColor={theme.icon.iconPlus.color.initial}
        IconOnPressColor={theme.icon.iconPlus.color.pressed}
        IconDisabledColor={theme.icon.iconPlus.color.disabled}
        IconSize={56}
        borderRadius={32}
        InnerIconColor={theme.icon.iconPlus.icon.initial}
        InnerIconDisabledColor={theme.icon.iconPlus.icon.disabled}
        InnerIconOnPressColor={theme.icon.iconPlus.icon.pressed}
        InnerIconSize={24}
        Icon={<PlusIcon />}
      />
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
