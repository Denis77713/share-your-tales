import { useTheme } from '@shared/hooks'
import { Button } from '@shared/ui'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { View } from 'react-native'
import { getStyles } from './index.style'

const Index = () => {
  const styles = useTheme(getStyles)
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
