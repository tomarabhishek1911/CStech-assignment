import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

// Get auth header
const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return { Authorization: `Bearer ${user?.token}` };
};

// Upload CSV/XLSX and distribute
export const uploadList = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await axios.post(`${BASE_URL}/api/lists/upload`, formData, {
    headers: { ...getAuthHeader(), "Content-Type": "multipart/form-data" },
  });

  return data;
};

// Get all distributed lists
export const fetchLists = async () => {
  const { data } = await axios.get(`${BASE_URL}/api/lists`, { headers: getAuthHeader() });
  return data;
};

// Get lists by agent
export const fetchListsByAgent = async (agentId) => {
  const { data } = await axios.get(`${BASE_URL}/api/lists/${agentId}`, { headers: getAuthHeader() });
  return data;
};

