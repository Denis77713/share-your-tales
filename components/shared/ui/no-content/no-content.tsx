import { ListNoContentIcon } from '@shared/assets/icons/list-no-content-icon'
import { useAppTheme, useTheme } from '@shared/hooks'
import { FC } from 'react'
import { Text, View } from 'react-native'
import { getStyles } from './no-content.style'

type NoContent = {
  text: string
}

export const NoContent: FC<NoContent> = ({ text }) => {
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()

  return (
    <View style={styles.container}>
      <ListNoContentIcon
        fill={theme.background.registrationSuccess}
        color={theme.text.registrationSuccess}
      />
      <Text style={styles.text}>{text}</Text>
    </View>
  )
}
