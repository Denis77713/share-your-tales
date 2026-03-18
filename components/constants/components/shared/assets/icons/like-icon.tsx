import * as React from 'react'
import Svg, { Path, SvgProps } from 'react-native-svg'
export const LikeIcon: React.FC<SvgProps> = ({ ...props }) => (
  <Svg
    width={props.width ? props.width : 18}
    height={props.height ? props.height : 16}
    viewBox="0 0 18 16"
    fill="none"
    {...props}
  >
    <Path
      d="M16.95 4.67727C16.95 2.5083 15.0612 0.75 12.7312 0.75C10.9892 0.75 9.49375 1.73293 8.85 3.13553C8.20625 1.73293 6.71081 0.75 4.96875 0.75C2.6388 0.75 0.75 2.5083 0.75 4.67727C0.75 10.9789 8.85 15.15 8.85 15.15C8.85 15.15 16.95 10.9789 16.95 4.67727Z"
      fill={props.fill ? props.fill : '#DEDEDE'}
      stroke={props.stroke ? props.stroke : '#DEDEDE'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
