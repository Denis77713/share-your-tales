import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isRegister: string | null;
  userId: number | null;
  isAuth: boolean;
}

const initialState: AuthState = {
  token: null,
  isLoading: false,
  error: null,
  isRegister: null,
  userId: null,
  isAuth: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.isRegister = null;
      state.userId = null;
    },
    editLoad: (state, action) => {
      state.isLoading = action.payload;
    },
    registred: (state) => {
      state.token = state.isRegister;
    },
  },
  extraReducers: (builder) => {
    builder;
    // .addCase(signUpThunk.fulfilled, (state, action) => {
    //   const { token, id } = action.payload;
    //   state.isRegister = token;
    //   state.userId = id;
    // })
    // .addCase(signInThunk.fulfilled, (state, action) => {
    //   const { token, id } = action.payload;
    //   state.token = token;
    //   state.isAuth = true;
    //   state.userId = id;
    // });
  },
});

export const { logout, editLoad, registred } = authSlice.actions;
export default authSlice.reducer;
