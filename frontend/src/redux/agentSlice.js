import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAgents, addAgent, deleteAgent } from "../api/agentApi";

// Async thunks
export const getAgents = createAsyncThunk("agents/getAll", async (_, { rejectWithValue }) => {
  try {
    return await fetchAgents();
  } catch (err) {
    return rejectWithValue(err.response.data.message || err.message);
  }
});

export const createAgent = createAsyncThunk("agents/add", async (agentData, { rejectWithValue }) => {
  try {
    return await addAgent(agentData);
  } catch (err) {
    return rejectWithValue(err.response.data.message || err.message);
  }
});

export const removeAgent = createAsyncThunk("agents/delete", async (id, { rejectWithValue }) => {
  try {
    await deleteAgent(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response.data.message || err.message);
  }
});

// Slice
const agentSlice = createSlice({
  name: "agents",
  initialState: { agents: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get all
      .addCase(getAgents.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(getAgents.fulfilled, (state, action) => { state.loading = false; state.agents = action.payload; })
      .addCase(getAgents.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Add
      .addCase(createAgent.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createAgent.fulfilled, (state, action) => { state.loading = false; state.agents.push(action.payload); })
      .addCase(createAgent.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      // Delete
      .addCase(removeAgent.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(removeAgent.fulfilled, (state, action) => {
        state.loading = false;
        state.agents = state.agents.filter((a) => a._id !== action.payload);
      })
      .addCase(removeAgent.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export default agentSlice.reducer;

