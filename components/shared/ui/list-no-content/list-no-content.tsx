import { useAppTheme, useTheme } from '@shared/hooks'
import { FC } from 'react'
import { Text, View } from 'react-native'
import { ListNoContentIcon } from '../../assets/icons/list-no-content-icon'

type ListNoContentProps = {
  text: string
}

export const ListNoContent: FC<ListNoContentProps> = ({ text }) => {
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
