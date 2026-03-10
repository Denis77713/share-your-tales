import { Animated, StyleSheet } from 'react-native'

export const getStyles = (
  spin: Animated.AnimatedInterpolation<string | number>,
) => {
  return StyleSheet.create({
    rotate: {
      transform: [{ rotate: spin }],
    },
  })
}
