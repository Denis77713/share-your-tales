import { useTheme } from '@shared/hooks'
import { useAppSelector } from '@shared/store'
import { Button } from '@shared/ui'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { View } from 'react-native'
import { getStyles } from './index.style'

const Index = () => {
  const user = useAppSelector((state) => state.auth.user)

  useEffect(() => {
    if (user) {
      router.replace('/(tabs)/main')
    }
  })

  const styles = useTheme(getStyles)
  if (user) {
    return null
  }
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require('../assets/images/indexFon.png')}
      />
      <Button
        onPress={() => router.replace('/(auth)/register')}
        style={styles.button}
        text="Create an account"
      />
      <Button
        onPress={() => router.replace('/(tabs)/main')}
        style={styles.button2}
        text="tab"
      />
    </View>
  )
}

export default Index
