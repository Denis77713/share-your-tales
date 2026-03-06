import { FC, useEffect, useRef } from 'react'
import { KeyboardProvider } from 'react-native-keyboard-controller'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

import { ApolloProvider } from '@apollo/client/react'
import { SplashScreen } from '@entities/splash-screen.tsx/ui/splash-screen'
import { baseApi } from '@shared/api'
import { persister, store } from '@shared/store'
import ExpoFullscreenSplash, {
  SplashScreenRef,
} from 'expo-fullscreen-splash'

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

  return (
    <Provider store={store}>
      <PersistGate persistor={persister}>
        <ApolloProvider client={baseApi}>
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
      </PersistGate>
    </Provider>
  )
}
