import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import agentReducer from "./agentSlice";
import listReducer from './listSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    agents : agentReducer,
    lists : listReducer,
  },
});

export default store;

