import { DeleteIcon } from '@shared/assets/icons/delete-icon'
import { useAppTheme, useTheme } from '@shared/hooks'
import React, { FC, ReactNode } from 'react'
import { Text, View } from 'react-native'
import {
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler'
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import { getStyles } from './swappable.style'

type SwappableCardProps = {
  children: ReactNode
  onDelete: () => void
}

export const SwappableCard: FC<SwappableCardProps> = ({
  children,
  onDelete,
}) => {
  const translateX = useSharedValue(0)

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-5, 5])
    .onUpdate((e) => {
      if (e.translationX < 0) {
        translateX.value = e.translationX
        translateX.value = Math.max(e.translationX, -80)
      }
    })
    .onEnd((e) => {
      if (e.translationX < -80) {
        translateX.value = withSpring(-80)
        runOnJS(onDelete)()
      } else {
        translateX.value = withSpring(0)
      }
    })

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }))

  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()
  return (
    <View style={styles.cardContainer}>
      <View style={styles.deleteIcon}>
        <DeleteIcon fill={theme.control.delete.icon} />
        <Text style={styles.text}>Delete</Text>
      </View>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.card, animatedStyle]}>
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  )
}
