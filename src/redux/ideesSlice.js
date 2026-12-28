import { createSlice } from '@reduxjs/toolkit';

export const ideesSlice = createSlice({
  name: 'idees',
  initialState: { liste: [] },
  reducers: {
    setIdees: (state, action) => {
      state.liste = action.payload;
    },
    ajouterIdee: (state, action) => {
      state.liste.unshift(action.payload);
    },
    // remplace l'ancienne version par la nouvelle
    modifierIdee: (state, action) => {
      state.liste = state.liste.map((idee) =>
        idee._id === action.payload._id ? action.payload : idee
      );
    },
    supprimerIdee: (state, action) => {
      state.liste = state.liste.filter((idee) => idee._id !== action.payload);
    }
  }
});

export const { setIdees, ajouterIdee, modifierIdee, supprimerIdee } = ideesSlice.actions;
export default ideesSlice.reducer;
