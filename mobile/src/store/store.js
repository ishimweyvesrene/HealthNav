import { configureStore } from '@reduxjs/toolkit';
import facilityReducer from './slices/facilitySlice';
import masterDataReducer from './slices/masterDataSlice';

export const store = configureStore({
  reducer: {
    facilities: facilityReducer,
    masterData: masterDataReducer,
  },
});
