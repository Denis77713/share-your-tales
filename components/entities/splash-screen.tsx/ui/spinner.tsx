import { useTheme } from '@shared/hooks'
import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { getStyles } from './splash-screen.styles'

export const Spinner = () => {
  const styles = useTheme(getStyles)
  const spinnerImages = [
    require('../../../../assets/images/spinner-one.png'),
    require('../../../../assets/images/spinner-two.png'),
    require('../../../../assets/images/spinner-tree.png'),
    require('../../../../assets/images/spinner-four.png'),
  ]

  const rotateValue = useRef(new Animated.Value(0)).current
  const [imageIndex, setImageIndex] = useState(0)

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateValue, {
        toValue: 1,
        duration: 5000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % spinnerImages.length)
    }, 200)

    return () => clearInterval(interval)
  }, [])

  const rotate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  })
  return (
    <View style={styles.container}>
      <Animated.Image
        source={spinnerImages[imageIndex]}
        style={[
          {
            transform: [{ rotate }],
          },
        ]}
        resizeMode="cover"
      />
    </View>
  )
}
