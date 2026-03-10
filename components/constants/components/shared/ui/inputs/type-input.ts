import { ReactNode } from 'react'
import { ViewStyle } from 'react-native'

export type InputProps = {
  isLoad?: boolean
  content: string
  buttonBgStyleDisabled?: ViewStyle
  textColorDisabled?: string
  beforeContent?: ReactNode
  afterContent?: ReactNode
}
