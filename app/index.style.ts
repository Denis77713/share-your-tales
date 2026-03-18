import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'
export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    container: {
      position: 'relative',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      flex: 1,
      width: '100%',
    },
    button: {
      position: 'absolute',
      bottom: 50,
    },
    button2: {
      position: 'absolute',
      bottom: 170,
      flexDirection: 'row',
    },
    text: {
      marginLeft: 8,
      color: theme.text.contrast,
    },
  })
}
