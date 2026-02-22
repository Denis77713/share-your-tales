import * as React from 'react'
import Svg, { Path, SvgProps } from 'react-native-svg'
export const EyeIsOpenIcon: React.FC<SvgProps> = ({ ...props }) => (
  <Svg
    width={props.width ? props.width : 19}
    height={props.height ? props.height : 14}
    viewBox="0 0 19 14"
    fill="none"
    {...props}
  >
    <Path
      d="M9.44552 9.5C10.8262 9.5 11.9454 8.38071 11.9454 7C11.9454 5.61929 10.8262 4.5 9.44552 4.5C8.06485 4.5 6.94559 5.61929 6.94559 7C6.94559 8.38071 8.06485 9.5 9.44552 9.5Z"
      fill={props.fill ? props.fill : '#696969'}
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0.110052 7.59038C-0.0368066 7.20873 -0.0366798 6.78563 0.110407 6.40408C1.55453 2.65788 5.18894 0 9.44411 0C13.7014 0 17.3373 2.66051 18.7799 6.40962C18.9268 6.79127 18.9267 7.21437 18.7796 7.59593C17.3355 11.3421 13.7011 14 9.44589 14C5.18862 14 1.55273 11.3395 0.110052 7.59038ZM13.4458 7C13.4458 9.20914 11.655 11 9.44589 11C7.23682 11 5.44601 9.20914 5.44601 7C5.44601 4.79086 7.23682 3 9.44589 3C11.655 3 13.4458 4.79086 13.4458 7Z"
      fill={props.fill ? props.fill : '#696969'}
    />
  </Svg>
)
