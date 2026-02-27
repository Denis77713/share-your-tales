import { persister, store } from '@shared/store'
import { Stack } from 'expo-router'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

function RootLayout() {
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
              name="(tabs)"
              options={{ headerShown: false }}
            />
          )}
        </Stack>
      </PersistGate>
    </Provider>
  )
}
export default RootLayout
