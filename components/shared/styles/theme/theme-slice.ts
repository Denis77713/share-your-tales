import { createSlice } from "@reduxjs/toolkit";
import { APP_LIGHT_COLOR_THEME, AppTheme } from "./theme";

const initialState: AppTheme = {
  id: "light",
  color: APP_LIGHT_COLOR_THEME,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    switchTheme: (state, action: { payload: AppTheme }) => {
      const { id, color } = action.payload;
      state.id = id;
      state.color = color;
    },
  },
});

export const { switchTheme } = themeSlice.actions;
export default themeSlice.reducer;
