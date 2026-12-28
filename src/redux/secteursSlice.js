import { createSlice } from '@reduxjs/toolkit';

export const secteursSlice = createSlice({
  name: 'secteurs',
  initialState: { liste: [] },
  reducers: {
    setSecteurs: (state, action) => {
      state.liste = action.payload;
    }
  }
});

export const { setSecteurs } = secteursSlice.actions;
export default secteursSlice.reducer;
