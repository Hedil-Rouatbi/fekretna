import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import ideesReducer from './ideesSlice';
import secteursReducer from './secteursSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    idees: ideesReducer,
    secteurs: secteursReducer,
    ui: uiReducer
  }
});
