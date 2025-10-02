import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { uploadNewList, getAllLists } from "../redux/listSlice";
import { getAgents } from "../redux/agentSlice";

const Lists = () => {
  const dispatch = useDispatch();
  const { lists, loading, error } = useSelector((state) => state.lists);
  const { agents } = useSelector((state) => state.agents);
  const [file, setFile] = useState(null);

  useEffect(() => {
    dispatch(getAgents());
    dispatch(getAllLists());
  }, [dispatch]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (file) dispatch(uploadNewList(file));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Lists</h2>

      <form onSubmit={handleUpload} className="mb-6 flex items-center gap-2">
        <input type="file" accept=".csv, .xlsx, .xls" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit" className="bg-blue-600 text-white py-1 px-4 rounded hover:bg-blue-700">Upload & Distribute</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="overflow-x-auto">
        <table className="table-auto border-collapse border w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-2 py-1">First Name</th>
              <th className="border px-2 py-1">Phone</th>
              <th className="border px-2 py-1">Notes</th>
              <th className="border px-2 py-1">Assigned To</th>
            </tr>
          </thead>
          <tbody>
            {lists.map((item) => (
              <tr key={item._id}>
                <td className="border px-2 py-1">{item.firstName}</td>
                <td className="border px-2 py-1">{item.phone}</td>
                <td className="border px-2 py-1">{item.notes}</td>
                <td className="border px-2 py-1">{item.assignedTo?.name || "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Lists;

