import { createSlice } from '@reduxjs/toolkit'
import { GenderType } from '@shared/api/graphql/generated'

type UserModel =
  | {
      __typename?: 'UserModel' | undefined
      id: string
      email: string
      firstName?: string | null | undefined
      lastName?: string | null | undefined
      middleName?: string | null | undefined
      avatarUrl?: string | null | undefined
      birthDate?: string | null | undefined
      country?: string | null | undefined
      gender?: GenderType | null
      phone?: string | null | undefined
      createdAt: string
      updatedAt: string
      deletedAt?: string | null | undefined
    }
  | null
  | undefined

interface AuthState {
  user: UserModel | null
  token: string | null | undefined
  password: string | null
}

const initialState: AuthState = {
  user: null,
  token: null,
  password: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.password = null
    },
    signInReducer: (state, action: { payload: AuthState }) => {
      const { user, token, password } = action.payload
      state.user = user
      state.token = token
      state.password = password
    },
    signUpReducer: (state, action: { payload: AuthState }) => {
      const { user, token, password } = action.payload
      state.user = user
      state.token = token
      state.password = password
    },
    testToken: (state, action: { payload: string }) => {
      state.token = action.payload
    },
    updateUser: (state, action: { payload: UserModel }) => {
      state.user = action.payload
    },
  },
})

export const {
  logout,
  signInReducer,
  signUpReducer,
  testToken,
  updateUser,
} = authSlice.actions
export default authSlice.reducer
