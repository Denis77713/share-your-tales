import { useTheme } from '@shared/hooks'
import { getStyles } from 'app/index.style'
import React from 'react'
import { Image } from 'react-native'

export function SplashScreen() {
  const styles = useTheme(getStyles)

  return (
    <Image
      source={require('../../../../assets/images/indexFon.png')}
      style={styles.image}
      resizeMode="cover"
    />
  )
}
