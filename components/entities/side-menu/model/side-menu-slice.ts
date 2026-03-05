import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isOpened: false,
}

const sideMenuSlice = createSlice({
  name: 'sideMenu',
  initialState,
  reducers: {
    switchSideMenu: (state, action) => {
      state.isOpened = action.payload
    },
  },
})

export const { switchSideMenu } = sideMenuSlice.actions
export default sideMenuSlice.reducer
