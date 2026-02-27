import authSlice from '@features/auth/model/auth-slice'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { configureStore } from '@reduxjs/toolkit'
import { baseApi } from '@shared/api/base-api'
import themeSlice from '@shared/styles/theme/theme-slice'

import {
  TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from 'react-redux'
import { combineReducers } from 'redux'
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist'

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth'],
  blacklist: [baseApi.reducerPath],
}

const rootReducer = combineReducers({
  theme: themeSlice,
  auth: authSlice,
  [baseApi.reducerPath]: baseApi.reducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }).concat(baseApi.middleware),
})

export const persister = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> =
  useSelector

// import authSlice from '@features/auth/model/auth-slice'
// import { configureStore } from '@reduxjs/toolkit'
// import { baseApi } from '@shared/api/base-api'
// import themeSlice from '@shared/styles/theme/theme-slice'

// import {
//   TypedUseSelectorHook,
//   useDispatch,
//   useSelector,
// } from 'react-redux'

// export const store = configureStore({
//   reducer: {
//     theme: themeSlice,
//     auth: authSlice,
//     [baseApi.reducerPath]: baseApi.reducer,
//   },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(baseApi.middleware),
// })

// export const persister = null // временно

// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch
// export const useAppDispatch = () => useDispatch<AppDispatch>()
// export const useAppSelector: TypedUseSelectorHook<RootState> =
//   useSelector
