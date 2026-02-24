import * as React from 'react'
import Svg, { Circle, Path, SvgProps } from 'react-native-svg'
export const SpinnerIcon: React.FC<SvgProps> = ({ ...props }) => (
  <Svg
    width={props.width ? props.width : 24}
    height={props.height ? props.height : 24}
    viewBox="0 0 24 24"
    fill="none"
  >
    <Circle
      opacity={0.5}
      cx={12}
      cy={12}
      r={9}
      stroke={props.fill ? props.fill : 'red'}
      strokeWidth={2}
    />
    <Path
      d="M12 21C7.02944 21 3 16.9706 3 12"
      stroke={props.stroke ? props.stroke : 'blue'}
      strokeWidth={2}
    />
  </Svg>
)
