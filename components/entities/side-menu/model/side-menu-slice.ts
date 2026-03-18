import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isOpened: false,
  disableSwipe: false,
}

const sideMenuSlice = createSlice({
  name: 'sideMenu',
  initialState,
  reducers: {
    switchSideMenu: (state, action) => {
      state.isOpened = action.payload
    },
    switchDisableSwipe: (state, action) => {
      state.disableSwipe = action.payload
    },
  },
})

export const { switchSideMenu, switchDisableSwipe } =
  sideMenuSlice.actions
export default sideMenuSlice.reducer
