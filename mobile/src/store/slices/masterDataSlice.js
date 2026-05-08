import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { masterDataService } from '../../services/api';

export const fetchServices = createAsyncThunk(
  'masterData/fetchServices',
  async (_, { rejectWithValue }) => {
    try {
      const response = await masterDataService.getServices();
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const fetchInsurance = createAsyncThunk(
  'masterData/fetchInsurance',
  async (_, { rejectWithValue }) => {
    try {
      const response = await masterDataService.getInsurance();
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

const masterDataSlice = createSlice({
  name: 'masterData',
  initialState: {
    services: [],
    insurance: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.services = action.payload;
      })
      .addCase(fetchInsurance.fulfilled, (state, action) => {
        state.insurance = action.payload;
      });
  },
});

export default masterDataSlice.reducer;
