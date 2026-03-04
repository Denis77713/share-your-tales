import React from 'react'
import { Image } from 'react-native'
import { styles } from './splash-screen.styles'

export function SplashScreen() {
  return (
    <Image
      source={require('../../../../assets/images/indexFon.png')}
      style={styles.image}
      resizeMode="cover"
    />
  )
}
