import { Button } from '@shared/ui'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { StyleSheet, View } from 'react-native'

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0553',
  },
  button: {
    position: 'absolute',
    bottom: 50,
  },
  button2: {
    position: 'absolute',
    bottom: 170,
  },
})

const Index = () => {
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
