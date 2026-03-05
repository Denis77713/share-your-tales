import { switchSideMenu } from '@entities/side-menu'
import { useTheme } from '@shared/hooks'
import { useAppDispatch } from '@shared/store'
import { Avatar } from '@shared/uIkit'
import { FC } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { getStyles } from './header-tabs.style'

type HeaderTabsProps = {
  text: string
}

export const HeaderTabs: FC<HeaderTabsProps> = ({ text }) => {
  const styles = useTheme(getStyles)
  const dispatch = useAppDispatch()
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{text}</Text>
      <TouchableOpacity
        onPress={() => dispatch(switchSideMenu(true))}
      >
        <Avatar size="small" />
      </TouchableOpacity>
    </View>
  )
}
