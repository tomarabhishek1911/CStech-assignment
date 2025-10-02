import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Agents from "./pages/Agents.jsx";
import Lists from "./pages/Lists.jsx"
import Home from "./pages/Home.jsx";
const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path = "/agents"
        element={
          <ProtectedRoute>
            <Agents/>
          </ProtectedRoute>
        }
      />
      <Route
        path = "/lists"
        element={
          <ProtectedRoute>
            <Lists/>
          </ProtectedRoute>
        }
      />
    </Routes>
  </BrowserRouter>
);

export default App;
