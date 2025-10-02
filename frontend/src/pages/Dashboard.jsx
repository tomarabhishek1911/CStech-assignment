import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAgents } from "../redux/agentSlice";
import { getAllLists } from "../redux/listSlice";
import Navbar from "../components/Navbar.jsx";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { agents } = useSelector((state) => state.agents);
  const { lists } = useSelector((state) => state.lists);

  useEffect(() => {
    dispatch(getAgents());
    dispatch(getAllLists());
  }, [dispatch]);

  // Count how many list items each agent has
  const agentDistribution = agents.map((agent) => {
    const count = lists.filter((item) => item.assignedTo === agent._id).length;
    return { ...agent, totalItems: count };
  });

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-blue-100 p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Total Agents</h3>
            <p className="text-3xl font-bold">{agents.length}</p>
          </div>
          <div className="bg-green-100 p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Total Lists</h3>
            <p className="text-3xl font-bold">{lists.length}</p>
          </div>
        </div>

        {/* Agent-wise Distribution */}
        <h3 className="text-xl font-semibold mb-4">Agent Distribution</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {agentDistribution.map((agent) => (
            <div
              key={agent._id}
              className="bg-white border rounded shadow p-4 flex flex-col items-center"
            >
              <h4 className="text-lg font-bold">{agent.name}</h4>
              <p className="text-gray-600">{agent.email}</p>
              <p className="mt-2 text-blue-600 font-semibold">
                {agent.count} items
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
