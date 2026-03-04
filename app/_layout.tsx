import { ApolloClient, InMemoryCache } from '@apollo/client/core'
import { HttpLink } from '@apollo/client/link/http'
import { ApolloProvider } from '@apollo/client/react'
import { SplashScreen } from '@entities/splash-screen.tsx/ui/splash-screen'
import { persister, store } from '@shared/store'
import ExpoFullscreenSplash, {
  SplashScreenRef,
} from 'expo-fullscreen-splash'
import { router, Stack } from 'expo-router'
import { useEffect, useRef } from 'react'
import { KeyboardProvider } from 'react-native-keyboard-controller'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

export default function RootLayout() {
  const splashRef = useRef<SplashScreenRef>(null)

  useEffect(() => {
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

  const httpLink = new HttpLink({
    uri: 'https://internship-social-media.purrweb.net/graphql',
  })

  const client = new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  })

  return (
    <Provider store={store}>
      <PersistGate persistor={persister}>
        <ApolloProvider client={client}>
          <KeyboardProvider>
            <ExpoFullscreenSplash
              ref={splashRef}
              SplashComponent={<SplashScreen />}
              autoHide={false}
            >
              <Stack screenOptions={{ headerShown: false }} />
            </ExpoFullscreenSplash>
          </KeyboardProvider>
        </ApolloProvider>
      </PersistGate>
    </Provider>
  )
}
