

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import Employees from "./pages/Employees";

import Tasks from "./pages/Tasks";

import Reports from "./pages/Reports";

function App() {
  return (

<BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />


        <Route element={<ProtectedRoute />}>

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/tasks" element={<Tasks />} />

        </Route>

        <Route element={<ProtectedRoute adminOnly />}>

          <Route path="/employees" element={<Employees />} />

          <Route path="/reports" element={<Reports />} />

        </Route>



        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
