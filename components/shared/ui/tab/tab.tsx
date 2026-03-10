import { useTheme } from '@shared/hooks/use-theme'
import React, { FC } from 'react'
import { Text, TouchableOpacity, View, ViewProps } from 'react-native'
import { getStyles } from './tab.style'

type TabProps = ViewProps & {
  left: string
  right: string
  active: string
  setActive: React.Dispatch<React.SetStateAction<string>>
  numLeft?: number
  numRight?: number
  onPress: () => void
}

export const Tab: FC<TabProps> = ({
  left,
  right,
  active,
  setActive,
  numLeft,
  numRight,
  onPress,
  ...props
}) => {
  const styles = useTheme(getStyles)

  return (
    <View style={styles.container} {...props}>
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, active === 'left' && styles.activeTab]}
          onPress={() => {
            setActive('left')
            onPress()
          }}
        >
          <Text
            style={[
              styles.regular,
              styles.text,
              active === 'left' && styles.activeText,
            ]}
          >
            {left}
          </Text>
          {numLeft && (
            <Text style={[styles.regular]}>({numLeft})</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, active === 'right' && styles.activeTab]}
          onPress={() => {
            setActive('right')
            onPress()
          }}
        >
          <Text
            style={[
              styles.regular,
              styles.text,
              active === 'right' && styles.activeText,
            ]}
          >
            {right}
          </Text>
          {numRight && (
            <Text style={[styles.regular]}>({numRight})</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  )
}
