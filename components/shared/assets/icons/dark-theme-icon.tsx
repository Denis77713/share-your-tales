import * as React from 'react'
import Svg, { Path, SvgProps } from 'react-native-svg'
export const DarkThemeIcon: React.FC<SvgProps> = ({ ...props }) => (
  <Svg
    width={props.width ? props.width : 21}
    height={props.height ? props.height : 21}
    viewBox="0 0 21 21"
    fill="none"
    {...props}
  >
    <Path
      d="M19.5019 13.5039C18.347 13.9858 17.0796 14.2519 15.75 14.2519C10.3652 14.2519 6 9.88672 6 4.50194C6 3.17235 6.26614 1.90491 6.74806 0.75C3.22566 2.21981 0.75 5.69676 0.75 9.75194C0.75 15.1367 5.11522 19.5019 10.5 19.5019C14.5552 19.5019 18.0321 17.0263 19.5019 13.5039Z"
      fill={props.fill ? props.fill : 'white'}
      stroke={props.stroke ? props.stroke : 'white'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
