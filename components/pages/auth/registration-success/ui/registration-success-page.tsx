import { CompleteEllipseIcon } from '@shared/assets'
import { RegistrationSuccessIcon } from '@shared/assets/icons/registration-success-icon'
import { useAppTheme, useTheme } from '@shared/hooks'
import { Button } from '@shared/ui'
import { router } from 'expo-router'
import { Text, View } from 'react-native'
import { getStyles } from './registration-success-page.style'

const RegistrationSuccessPage = () => {
  const { theme } = useAppTheme()

  const styles = useTheme(getStyles)

  return (
    <View style={styles.container}>
      <RegistrationSuccessIcon
        fill={theme.background.registrationSuccess}
        color={theme.text.registrationSuccess}
      />
      <View style={styles.textContainer}>
        <CompleteEllipseIcon />
        <Text style={styles.text}>You have been registered</Text>
      </View>
      <Button
        text="Continue"
        onPress={() => router.replace('/(tabs)/main')}
      />
    </View>
  )
}

export default RegistrationSuccessPage
