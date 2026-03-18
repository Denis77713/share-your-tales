import * as React from 'react'
import Svg, { Path, SvgProps } from 'react-native-svg'
export const CompleteEllipseIcon: React.FC<SvgProps> = ({
  ...props
}) => (
  <Svg
    width={props.width ? props.width : 15}
    height={props.height ? props.height : 15}
    viewBox="0 0 15 15"
    fill="none"
    {...props}
  >
    <Path
      d="M5.05005 7.86255L6.73755 9.55005L9.55005 5.61255M14.05 7.30005C14.05 11.028 11.028 14.05 7.30005 14.05C3.57213 14.05 0.550049 11.028 0.550049 7.30005C0.550049 3.57213 3.57213 0.550049 7.30005 0.550049C11.028 0.550049 14.05 3.57213 14.05 7.30005Z"
      stroke={props.stroke ? props.stroke : '#B8DE64'}
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
