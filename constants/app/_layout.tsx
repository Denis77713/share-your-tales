import { persister, store } from '@shared/store'
import { Stack } from 'expo-router'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

function RootLayout() {
  const isAuth = false

  return (
    // <Provider store={store}>
    //   <View
    //     style={{
    //       flex: 1,
    //       justifyContent: 'center',
    //       alignItems: 'center',
    //     }}
    //   >
    //     <Text>Hello World</Text>
    //   </View>
    // </Provider>
    //
    // <View
    //   style={{
    //     flex: 1,
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //   }}
    // >
    //   <Text>Hello World</Text>
    // </View>
    //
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
