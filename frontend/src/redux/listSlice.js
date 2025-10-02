import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { uploadList, fetchLists } from "../api/listApi";

// Async thunks
export const uploadNewList = createAsyncThunk("lists/upload", async (file, { rejectWithValue }) => {
  try {
    return await uploadList(file);
  } catch (err) {
    return rejectWithValue(err.response.data.message || err.message);
  }
});

export const getAllLists = createAsyncThunk("lists/getAll", async (_, { rejectWithValue }) => {
  try {
    return await fetchLists();
  } catch (err) {
    return rejectWithValue(err.response.data.message || err.message);
  }
});

// Slice
const listSlice = createSlice({
  name: "lists",
  initialState: { lists: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(uploadNewList.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(uploadNewList.fulfilled, (state, action) => { state.loading = false; state.lists = action.payload.distributed; })
      .addCase(uploadNewList.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(getAllLists.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(getAllLists.fulfilled, (state, action) => { state.loading = false; state.lists = action.payload; })
      .addCase(getAllLists.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export default listSlice.reducer;


