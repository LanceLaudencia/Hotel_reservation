import "./TopBar.css";

export default function TopBar() {
  return (
    <div className="topbar">
      <h3>Welcome to Hotel Reservation System</h3>
      <div className="topbar-right">
        <span className="user-name">Admin</span>
        <img
          src="https://i.pravatar.cc/40"
          className="avatar"
          alt="user"
        />
      </div>
    </div>
  );
}
