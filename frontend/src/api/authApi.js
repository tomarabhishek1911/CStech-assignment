import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export const loginUser = async (credentials) => {
  const { data } = await axios.post(`${BASE_URL}/api/auth/login`, credentials);
  return data; // { _id, name, email, token }
};

export const registerUser = async (userData) => {
  const { data } = await axios.post(`${BASE_URL}/api/auth/register`, userData);
  return data;
};
