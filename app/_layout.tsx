import { persister, store } from '@shared/store'
import SplashScreen from 'components/SplashScreen'
import ExpoFullscreenSplash from 'expo-fullscreen-splash'
import { router, Stack } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

export default function RootLayout() {
  const splashRef = useRef(null)

  useEffect(() => {
    // Например, скрыть через 2 секунды
    const timer = setTimeout(() => {
      splashRef.current?.hide()
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const isAuth = false
  useEffect(() => {
    if (isAuth) {
      setTimeout(() => {
        router.replace('/(tabs)/main')
      }, 0)
    }
  })
  return (
    <Provider store={store}>
      <PersistGate persistor={persister}>
        <ExpoFullscreenSplash
          ref={splashRef}
          SplashComponent={<SplashScreen />}
          autoHide={false} // управляем сами через hide()
        >
          <Stack screenOptions={{ headerShown: false }} />
        </ExpoFullscreenSplash>
      </PersistGate>
    </Provider>
  )
}
