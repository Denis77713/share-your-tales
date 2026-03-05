import * as React from 'react'
import Svg, {
  ClipPath,
  Defs,
  G,
  Path,
  Rect,
  SvgProps,
} from 'react-native-svg'
export const CompleteIcon: React.FC<SvgProps> = ({ ...props }) => (
  <Svg
    width={props.width ? props.width : 20}
    height={props.height ? props.height : 20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <G clipPath="url(#clip0_23321_6143)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.7045 2.65347C17.034 2.9045 17.0976 3.37509 16.8466 3.70457L8.84657 14.2046C8.71541 14.3767 8.51627 14.4838 8.30033 14.4983C8.08439 14.5129 7.87271 14.4334 7.71967 14.2804L3.21967 9.78037C2.92678 9.48748 2.92678 9.0126 3.21967 8.71971C3.51256 8.42682 3.98744 8.42682 4.28033 8.71971L8.17351 12.6129L15.6534 2.79551C15.9045 2.46603 16.3751 2.40243 16.7045 2.65347Z"
        fill={props.fill ? props.fill : '#B8DE64'}
      />
    </G>
    <Defs>
      <ClipPath id="clip0_23321_6143">
        <Rect width={20} height={20} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
