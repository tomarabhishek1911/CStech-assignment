import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAgents, createAgent, removeAgent } from "../redux/agentSlice";

const Agents = () => {
  const dispatch = useDispatch();
  const { agents, loading, error } = useSelector((state) => state.agents);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    dispatch(getAgents());
  }, [dispatch]);

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch(createAgent({ name, email, mobile, password }));
    setName(""); setEmail(""); setMobile(""); setPassword("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this agent?")) {
      dispatch(removeAgent(id));
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Agents</h2>

      <form onSubmit={handleAdd} className="mb-6 flex flex-col max-w-sm">
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="mb-2 border px-2 py-1 rounded"/>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="mb-2 border px-2 py-1 rounded"/>
        <input placeholder="Mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} className="mb-2 border px-2 py-1 rounded"/>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="mb-2 border px-2 py-1 rounded"/>
        <button type="submit" className="bg-green-600 text-white py-1 rounded hover:bg-green-700">Add Agent</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <table className="table-auto border-collapse border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Email</th>
            <th className="border px-2 py-1">Mobile</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {agents.map((agent) => (
            <tr key={agent._id}>
              <td className="border px-2 py-1">{agent.name}</td>
              <td className="border px-2 py-1">{agent.email}</td>
              <td className="border px-2 py-1">{agent.mobile}</td>
              <td className="border px-2 py-1">
                <button onClick={() => handleDelete(agent._id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Agents;

