import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

export default function Routers() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <h1>Dashboard – Authenticated User Only</h1>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
