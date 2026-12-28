import { createSlice } from '@reduxjs/toolkit';

// le petit message qui s'affiche en bas de la page
export const uiSlice = createSlice({
  name: 'ui',
  initialState: { message: '', visible: false },
  reducers: {
    showToast: (state, action) => {
      state.message = action.payload;
      state.visible = true;
    },
    hideToast: (state) => {
      state.visible = false;
    }
  }
});

export const { showToast, hideToast } = uiSlice.actions;
export default uiSlice.reducer;
