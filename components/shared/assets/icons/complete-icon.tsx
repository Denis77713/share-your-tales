import * as React from 'react'
import Svg, { Path, SvgProps } from 'react-native-svg'
export const CompleteIcon: React.FC<SvgProps> = ({ ...props }) => (
  <Svg
    width={props.width ? props.width : 20}
    height={props.height ? props.height : 18}
    viewBox="0 0 20 18"
    fill="none"
    {...props}
  >
    <Path
      d="M0.75 9.75L7.5 16.5L18.75 0.75"
      stroke={props.stroke ? props.stroke : '#B8DE64'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
