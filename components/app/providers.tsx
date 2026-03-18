import { HttpLink } from '@apollo/client/link/http'
import { FC, useEffect, useRef } from 'react'
import { KeyboardProvider } from 'react-native-keyboard-controller'

import { ApolloProvider } from '@apollo/client/react'
import { SplashScreen } from '@entities/splash-screen.tsx/ui/splash-screen'
import { baseApi } from '@shared/api'
import { useAppSelector } from '@shared/store'
import ExpoFullscreenSplash, {
  SplashScreenRef,
} from 'expo-fullscreen-splash'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

type ProvidersProps = {
  children: React.ReactNode
}

export const Providers: FC<ProvidersProps> = ({ children }) => {
  const splashRef = useRef<SplashScreenRef>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      splashRef.current?.hide()
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const token = useAppSelector((state) => state.auth.token)
  const httpLink = new HttpLink({
    uri: 'https://internship-social-media.purrweb.net/graphql',
    headers: {
      authorization: `Bearer ${token}`,
    },
  })

  return (
    <GestureHandlerRootView>
      <ApolloProvider client={baseApi(httpLink)}>
        <KeyboardProvider>
          <ExpoFullscreenSplash
            ref={splashRef}
            SplashComponent={<SplashScreen />}
            autoHide={false}
          >
            {children}
          </ExpoFullscreenSplash>
        </KeyboardProvider>
      </ApolloProvider>
    </GestureHandlerRootView>
  )
}
