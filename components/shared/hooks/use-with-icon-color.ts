import { cloneElement } from 'react'
import { SvgProps } from 'react-native-svg'

export const UseWithIconColor = (
  icon: React.ReactElement<SvgProps>,
  color: string,
  width: number,
  height: number,
) => {
  return cloneElement(icon, {
    fill: color,
    stroke: color,
    width: width ? width : 24,
    height: height ? height : 24,
  } as Partial<SvgProps>)
}
