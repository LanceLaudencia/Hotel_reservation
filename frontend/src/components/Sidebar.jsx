import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const { pathname } = useLocation();

  const menus = [
    { name: "Dashboard", path: "/" },
    { name: "Guests", path: "/Guests" },
    { name: "Reservations", path: "/Reservations" },
    { name: "Rooms", path: "/Rooms" },
    { name: "Billing", path: "/Billing" },
    { name: "Reports", path: "/Reports" },
    { name: "Users", path: "/Users" },
  ];

  return (
    <div className="sidebar">
      <h2 className="logo">Hotel System</h2>

      <ul className="menu-list">
        {menus.map((m) => (
          <li key={m.path} className={pathname === m.path ? "active" : ""}>
            <Link to={m.path}>{m.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
