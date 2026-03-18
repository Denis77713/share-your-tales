import { useTheme } from '@shared/hooks'
import { Image, Platform } from 'react-native'
import { Spinner } from './spinner'
import { getStyles } from './splash-screen.styles'

export function SplashScreen() {
  const styles = useTheme(getStyles)

  return (
    <>
      {Platform.OS === 'ios' ? (
        <Image
          source={require('../../../../assets/images/indexFon.png')}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <Spinner />
      )}
    </>
  )
}
