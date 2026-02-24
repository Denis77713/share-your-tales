import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'
import {
  getBorderRadius,
  getIconColor,
  getIconSize,
  getPressColor,
} from './component/helpers'

export const styles = StyleSheet.create({
  opacity: {
    opacity: 0.5,
  },
  positionRelative: {
    position: 'relative',
  },
  positionSenter: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
})

type getStylesProps = {
  theme: AppColorTheme
  borderRadius?: number
  IconSize?: number
  IconColor?: string
  IconOnPressColor?: string
  IconDisabledColor?: string
}

export const getStyles = ({
  theme,
  borderRadius,
  IconSize,
  IconColor,
  IconOnPressColor,
  IconDisabledColor,
}: getStylesProps) => {
  let radius = getBorderRadius(borderRadius)
  let sizes = getIconSize(IconSize)
  let color = getIconColor(IconColor)
  let pressColor = getPressColor(IconOnPressColor)

  return StyleSheet.create({
    borderRadius: {
      borderRadius: radius,
    },
    IconSize: {
      width: sizes,
      height: sizes,
    },
    IconColor: {
      backgroundColor: color,
    },
    iconCenter: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    IconOnPressColor: {
      backgroundColor: pressColor,
    },
    IconDisabledColor: {
      backgroundColor: IconDisabledColor,
    },
  })
}
