import * as React from 'react'
import Svg, {
  ClipPath,
  Defs,
  G,
  Path,
  Rect,
  SvgProps,
} from 'react-native-svg'
export const CloseIcon: React.FC<SvgProps> = ({ ...props }) => (
  <Svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <G clipPath="url(#clip0_23637_2926)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.21967 3.21967C3.51256 2.92678 3.98744 2.92678 4.28033 3.21967L16.7803 15.7197C17.0732 16.0126 17.0732 16.4874 16.7803 16.7803C16.4874 17.0732 16.0126 17.0732 15.7197 16.7803L3.21967 4.28033C2.92678 3.98744 2.92678 3.51256 3.21967 3.21967Z"
        fill={props.fill ? props.fill : '#131313'}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.7803 3.21967C17.0732 3.51256 17.0732 3.98744 16.7803 4.28033L4.28033 16.7803C3.98744 17.0732 3.51256 17.0732 3.21967 16.7803C2.92678 16.4874 2.92678 16.0126 3.21967 15.7197L15.7197 3.21967C16.0126 2.92678 16.4874 2.92678 16.7803 3.21967Z"
        fill={props.fill ? props.fill : '#131313'}
      />
    </G>
    <Defs>
      <ClipPath id="clip0_23637_2926">
        <Rect width={20} height={20} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
