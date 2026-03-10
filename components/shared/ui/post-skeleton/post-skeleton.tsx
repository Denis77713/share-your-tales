import { useTheme } from '@shared/hooks'
import React, { FC, useEffect } from 'react'
import { View } from 'react-native'
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'
import { getStyles } from './post-skeleton.style'

type PostSkeletonProps = {
  isSingle?: boolean
}

export const PostSkeleton: FC<PostSkeletonProps> = ({ isSingle }) => {
  const styles = useTheme(getStyles)

  const opacity = useSharedValue(0.3)

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.8, {
        duration: 800,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    )
    return () => cancelAnimation(opacity)
  }, [])

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }))

  if (isSingle) {
    return (
      <Animated.View style={[styles.wrapperSingle, animatedStyle]}>
        <View style={styles.titleWrapperSingle}>
          <View style={styles.titleSkeleton} />
        </View>

        <View style={styles.imgSkeleton} />

        <View style={styles.descriptionSkeleton}>
          <View style={[styles.descriptionLine, { width: '100%' }]} />
          <View style={[styles.descriptionLine, { width: '90%' }]} />
          <View style={[styles.descriptionLine, { width: '60%' }]} />
        </View>

        <View style={styles.bottomWrapper}>
          <View style={styles.authorWrapper}>
            <View style={styles.authorImgSkeleton} />
            <View style={styles.authorNameSkeleton} />
          </View>
          <View style={styles.iconsWrapper}>
            <View style={styles.likeIconSkeleton} />
            <View style={styles.likeTextSkeleton} />
          </View>
        </View>
      </Animated.View>
    )
  }

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <View style={styles.titleWrapper}>
        <View style={styles.titleSkeleton} />
        <View style={styles.dateSkeleton} />
      </View>

      <View style={styles.imgSkeleton} />

      <View style={styles.bottomWrapper}>
        <View style={styles.authorWrapper}>
          <View style={styles.authorImgSkeleton} />
          <View style={styles.authorNameSkeleton} />
        </View>
        <View style={styles.iconsWrapper}>
          <View style={styles.likeIconSkeleton} />
          <View style={styles.likeTextSkeleton} />
        </View>
      </View>
    </Animated.View>
  )
}
