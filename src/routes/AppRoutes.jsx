import { Routes, Route } from "react-router-dom";

import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import Dashboard from "../pages/user/Dashboard";
import Scores from "../pages/user/Scores";
import Subscription from "../pages/user/Subscription";
import Charity from "../pages/user/Charity";
import DrawResults from "../pages/user/DrawResults";
import Winnings from "../pages/user/Winnings";
import AdminDashboard from "../pages/admin/AdminDashboard";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/scores" element={<Scores />} />
      <Route path="/subscription" element={<Subscription />} />
      <Route path="/charity" element={<Charity />} />
      <Route path="/draw-results" element={<DrawResults />} />
      <Route path="/winnings" element={<Winnings />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default AppRoutes;