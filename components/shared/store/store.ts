import sideMenuSlice from '@entities/side-menu/model/side-menu-slice'
import authSlice from '@features/auth/model/auth-slice'
import imageUploadSlice from '@features/image-upload/model/image-upload-slice'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { configureStore } from '@reduxjs/toolkit'
import themeSlice from '@shared/styles/theme/theme-slice'
import profileUploadSlice from '@widgets/edit-profile/model/edit-profile-slice'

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
  whitelist: ['auth', 'theme'],
}

const rootReducer = combineReducers({
  theme: themeSlice,
  auth: authSlice,
  sideMenu: sideMenuSlice,
  imageUploadSlice: imageUploadSlice,
  profileUploadSlice: profileUploadSlice,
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
    }).concat(),
})

export const persister = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> =
  useSelector
