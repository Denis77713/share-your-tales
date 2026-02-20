import { persister, store } from "@shared/store/store";
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persister}>
        <Stack />
      </PersistGate>
    </Provider>
  )
}
