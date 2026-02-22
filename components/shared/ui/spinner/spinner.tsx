import { SpinnerIcon } from '@shared/assets'
import React, { FC, useEffect, useMemo, useRef } from 'react'
import { Animated, Easing } from 'react-native'
import { loaderColorType } from '../button-icon/button-icon'
import { getStyles } from './spinner.style'

type SpinnerProps = {
  loaderColor?: loaderColorType
  size?: number
}

export const Spinner: FC<SpinnerProps> = ({ loaderColor, size }) => {
  const spinValue = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    )
    animation.start()
    return () => animation.stop()
  }, [spinValue])

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  })
  const styles = useMemo(() => getStyles(spin), [spin])

  return (
    <Animated.View style={styles.rotate}>
      {loaderColor ? (
        <SpinnerIcon
          width={size && size}
          height={size && size}
          fill={loaderColor.icon}
          stroke={loaderColor.fill}
        />
      ) : (
        <SpinnerIcon width={size && size} height={size && size} />
      )}
    </Animated.View>
  )
}
