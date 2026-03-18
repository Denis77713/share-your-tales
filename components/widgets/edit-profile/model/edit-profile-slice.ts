import { createSlice } from '@reduxjs/toolkit'

interface ImageUploadState {
  isSubmitProfile: boolean
}

const initialState: ImageUploadState = {
  isSubmitProfile: false,
}

const profileUploadSlice = createSlice({
  name: 'imageUpload',
  initialState,
  reducers: {
    switchEditProfile: (state) => {
      state.isSubmitProfile = !state.isSubmitProfile
    },
  },
})

export const { switchEditProfile } = profileUploadSlice.actions
export default profileUploadSlice.reducer
