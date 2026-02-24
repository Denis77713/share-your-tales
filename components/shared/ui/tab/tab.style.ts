import { AppColorTheme } from '@shared/styles/theme/theme'
import { TYPOGRAPHY } from '@shared/styles/typography'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    container: {},
    tabs: {
      flexDirection: 'row',
      backgroundColor: theme.control.tab.initial,
      borderRadius: 16,
      overflow: 'hidden',
    },
    tab: {
      height: 47,
      width: 171,
      flexDirection: 'row',
      justifyContent: 'center',
    },

    activeTab: {
      backgroundColor: theme.control.tab.active,
    },
    text: {
      height: '100%',
      textAlignVertical: 'center',
      color: theme.text.textTab.initial,
    },
    activeText: {
      color: theme.text.textTab.active,
    },
    content: {
      marginTop: 16,
    },
    regular: {
      ...TYPOGRAPHY.body_4_regular_18pt,
    },
  })
}
