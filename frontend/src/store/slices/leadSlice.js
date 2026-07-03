import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchLeads = createAsyncThunk('leads/fetchLeads', async (filters) => {
  const queryParams = new URLSearchParams(filters).toString();
  const response = await fetch(`/api/v1/leads?${queryParams}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });
  return response.json();
});

const leadSlice = createSlice({
  name: 'leads',
  initialState: { data: [], total: 0, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => { state.loading = true; })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.total = action.payload.pagination.total;
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default leadSlice.reducer;