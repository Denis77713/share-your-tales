import { persister, store } from '@shared/store/store'
import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

SplashScreen.preventAutoHideAsync()

function RootLayout() {
  const [loaded, error] = useFonts({
    'Outfit-Black': require('@shared/assets/fonts/outfit/Outfit-Black.ttf'),
    'Outfit-Bold': require('@shared/assets/fonts/outfit/Outfit-Bold.ttf'),
    'Outfit-ExtraBold': require('@shared/assets/fonts/outfit/Outfit-ExtraBold.ttf'),
    'Outfit-ExtraLight': require('@shared/assets/fonts/outfit/Outfit-ExtraLight.ttf'),
    'Outfit-Light': require('@shared/assets/fonts/outfit/Outfit-Light.ttf'),
    'Outfit-Medium': require('@shared/assets/fonts/outfit/Outfit-Medium.ttf'),
    'Outfit-Regular': require('@shared/assets/fonts/outfit/Outfit-Regular.ttf'),
    'Outfit-SemiBold': require('@shared/assets/fonts/outfit/Outfit-SemiBold.ttf'),
    'Outfit-Thin': require('@shared/assets/fonts/outfit/Outfit-Thin.ttf'),
    Nokwy: require('@shared/assets/fonts/nokwy/nokwy.otf'),
  })

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync()
    }
  }, [loaded, error])

  if (!loaded && !error) {
    return null
  }
  const isAuth = false

  return (
    <Provider store={store}>
      <PersistGate persistor={persister}>
        <Stack>
          {isAuth ? (
            <Stack.Screen
              name="(auth)"
              options={{ headerShown: false }}
            />
          ) : (
            <Stack.Screen
              name="(app)"
              options={{ headerShown: false }}
            />
          )}
        </Stack>
      </PersistGate>
    </Provider>
  )
}
export default RootLayout
