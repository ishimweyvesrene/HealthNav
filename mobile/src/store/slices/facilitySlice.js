import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { facilityService } from '../../services/api';

export const searchFacilities = createAsyncThunk(
  'facilities/search',
  async ({ lat, lng, serviceId, insuranceId }, { rejectWithValue }) => {
    try {
      const response = await facilityService.search(lat, lng, serviceId, insuranceId);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

const facilitySlice = createSlice({
  name: 'facilities',
  initialState: {
    results: [],
    loading: false,
    error: null,
    selectedFacility: null,
  },
  reducers: {
    setSelectedFacility: (state, action) => {
      state.selectedFacility = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchFacilities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchFacilities.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(searchFacilities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedFacility } = facilitySlice.actions;
export default facilitySlice.reducer;
