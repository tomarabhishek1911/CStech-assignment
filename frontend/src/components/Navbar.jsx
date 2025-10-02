import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="flex gap-4">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <Link to="/agents" className="hover:underline">Agents</Link>
        <Link to="/lists" className="hover:underline">Lists</Link>
      </div>
      <div className="flex items-center gap-4">
        <span>{user?.name}</span>
        <button onClick={handleLogout} className="bg-red-600 px-2 py-1 rounded hover:bg-red-700">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;

