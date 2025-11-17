import "./Users.css";
import { FaUserPlus, FaSearch, FaUserShield } from "react-icons/fa";

export default function Users() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Users</h1>
        <button className="btn primary">
          <FaUserPlus /> Add User
        </button>
      </div>

      <div className="filters">
        <input type="text" placeholder="Search user..." />
        <select>
          <option>All Roles</option>
          <option>Admin</option>
          <option>Staff</option>
        </select>
        <button className="btn"><FaSearch /></button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Date Created</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>U-001</td>
            <td>Admin User</td>
            <td><FaUserShield /> Administrator</td>
            <td>2025-01-01</td>
            <td><span className="status active">Active</span></td>
            <td><button className="btn small">Edit</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
