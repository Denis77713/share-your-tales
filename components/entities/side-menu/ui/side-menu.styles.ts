import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (
  theme: AppColorTheme,
  DRAWER_WIDTH: number,
) => {
  return StyleSheet.create({
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: theme.background.bgPrimaryOpacity,
      zIndex: 999,
    },
    overlayTouch: {
      flex: 1,
    },
    drawer: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: DRAWER_WIDTH,
      height: '100%',
      backgroundColor: theme.background.bgPrimary,
      zIndex: 1000,
      shadowColor: theme.background.bgPrimary,
      shadowOffset: { width: 2, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 10,
    },
    drawerContent: {
      flex: 1,
      marginTop: 80,
      marginBottom: 80,
      paddingHorizontal: 32,
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    icon: {
      marginBottom: 12,
    },
    drawerTitle: {
      ...TYPOGRAPHY.title_4_SemiBold_20pt,
      marginBottom: 60,
      color: theme.text.textPrimary,
    },
    profile: {
      marginBottom: 32,
    },
    wrapper: {
      flexDirection: 'column',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
    },
    flex: {
      flex: 1,
    },
  })
}
