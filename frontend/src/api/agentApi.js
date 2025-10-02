import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

// Get token from localStorage
const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return { Authorization: `Bearer ${user?.token}` };
};

// Fetch all agents
export const fetchAgents = async () => {
  const { data } = await axios.get(`${BASE_URL}/api/agents`, { headers: getAuthHeader() });
  return data;
};

// Add a new agent
export const addAgent = async (agentData) => {
  const { data } = await axios.post(`${BASE_URL}/api/agents`, agentData, { headers: getAuthHeader() });
  return data;
};

// Delete an agent
export const deleteAgent = async (id) => {
  const { data } = await axios.delete(`${BASE_URL}/api/agents/${id}`, { headers: getAuthHeader() });
  return data;
};

