import Sidebar from "./components/Sidebar";
import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Guests from "./pages/Guests";
import Reservations from "./pages/Reservations";
import Rooms from "./pages/Rooms";
import Billing from "./pages/Billing";
import Reports from "./pages/Reports";
import Users from "./pages/Users";
import TopBar from "./components/TopBar";
import Register from "./pages/Register";
import Verify from "./pages/Verify";
import Login from "./pages/Login";
import Chatbot from "./components/Chatbot";

import "./App.css";

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
       <Chatbot /> {/* Add this line */}

      <div className="main-content">
        <TopBar />

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
             <Route path="/Register" element={<Register />} />
        <Route path="/Verify" element={<Verify />} />
        <Route path="/Login" element={<Login />} />
            <Route path="/Guests" element={<Guests />} />
            <Route path="/Reservations" element={<Reservations />} />
            <Route path="/Rooms" element={<Rooms />} />
            <Route path="/Billing" element={<Billing />} />
            <Route path="/Reports" element={<Reports />} />
            <Route path="/Users" element={<Users />} />
            
          </Routes>
        </div>

      </div>
    </div>
  );
}
