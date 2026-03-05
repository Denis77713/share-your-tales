import { COLOR, RADIUS, SIZE } from './values'

type ButtonCoreType = 'sqare' | 'elips'
type ButtonSize = 'big' | 'medium' | 'small'
type IconOnPressColorType = 'dark' | 'light'

export const getBorderRadius = (
  borderRadius?: number | ButtonCoreType,
): number => {
  if (typeof borderRadius === 'number') return borderRadius

  switch (borderRadius) {
    case 'sqare':
      return RADIUS.SQUARE
    case 'elips':
      return RADIUS.ELIPS
    default:
      return RADIUS.DEFAULT
  }
}

export const getIconSize = (
  iconSize?: number | ButtonSize,
): number => {
  if (typeof iconSize === 'number') return iconSize

  switch (iconSize) {
    case 'big':
      return SIZE.BIG
    case 'medium':
      return SIZE.MEDIUM
    case 'small':
      return SIZE.SMALL
    default:
      return SIZE.DEFAULT
  }
}

export const getIconColor = (iconColor?: string): string => {
  return iconColor || COLOR.DEFAULT
}

export const getPressColor = (
  pressColor?: string | IconOnPressColorType,
): string => {
  if (typeof pressColor === 'string') return pressColor

  if (pressColor === undefined) return COLOR.PRESS_LIGHT

  switch (pressColor) {
    case 'dark':
      return COLOR.PRESS_DARK
    case 'light':
      return COLOR.PRESS_LIGHT
    default:
      return COLOR.PRESS_LIGHT
  }
}
