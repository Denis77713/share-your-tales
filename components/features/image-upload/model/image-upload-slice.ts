import { createSlice } from '@reduxjs/toolkit'

interface ImageUploadState {
  isUploading: boolean
}

const initialState: ImageUploadState = {
  isUploading: false,
}

const imageUploadSlice = createSlice({
  name: 'imageUpload',
  initialState,
  reducers: {
    switchUpload: (state) => {
      state.isUploading = !state.isUploading
    },
  },
})

export const { switchUpload } = imageUploadSlice.actions
export default imageUploadSlice.reducer
