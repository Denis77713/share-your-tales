import { persister, store } from '@shared/store'
import { router, Stack } from 'expo-router'
import { useEffect } from 'react'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

function RootLayout() {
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
        <Stack screenOptions={{ headerShown: false }} />
      </PersistGate>
    </Provider>
  )
}
export default RootLayout
