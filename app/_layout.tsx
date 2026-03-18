import { Providers } from '@app/providers'
import { persister, store } from '@shared/store'
import { Stack } from 'expo-router'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { DeepLinkHandler } from './deeplink-handler'

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persister}>
        <Providers>
          <DeepLinkHandler />
          <Stack screenOptions={{ headerShown: false }} />
        </Providers>
      </PersistGate>
    </Provider>
  )
}
