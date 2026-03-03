import React from 'react'
import { Image, StyleSheet } from 'react-native'

export default function SplashScreen() {
  return (
    <Image
      source={require('../assets/images/indexFon.png')}
      style={styles.image}
      resizeMode="cover"
    />
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0553',
  },
})
