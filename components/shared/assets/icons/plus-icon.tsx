import * as React from 'react'
import Svg, { Path, SvgProps } from 'react-native-svg'
export const PlusIcon: React.FC<SvgProps> = ({ ...props }) => (
  <Svg
    width={props.width ? props.width : 20}
    height={props.height ? props.height : 20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <Path
      d="M9.75 0.75V18.75M18.75 9.75L0.75 9.75"
      stroke={props.stroke ? props.stroke : '#131313'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
