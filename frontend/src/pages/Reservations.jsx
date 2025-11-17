import "./Reservations.css";
import { FaCalendarAlt, FaSearch, FaPlus, FaUser, FaBed } from "react-icons/fa";
import { useState } from "react";

export default function Reservations() {
  // ==========================
  // SAMPLE DATA (Replace with API later)
  // ==========================
  const initialReservations = [
    {
      id: 1024,
      guest: "John Doe",
      room: "Room 204",
      checkin: "2025-01-10",
      checkout: "2025-01-12",
      status: "Confirmed",
      price: 3500,
    },
    {
      id: 1025,
      guest: "Maria Santos",
      room: "Room 105",
      checkin: "2025-02-01",
      checkout: "2025-02-03",
      status: "Pending",
      price: 2200,
    },
    {
      id: 1026,
      guest: "Alex Cruz",
      room: "Room 310",
      checkin: "2025-02-10",
      checkout: "2025-02-14",
      status: "Checked-In",
      price: 5400,
    },
  ];

  const [reservations, setReservations] = useState(initialReservations);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  // ==========================
  // FILTER LOGIC
  // ==========================
  const filteredReservations = reservations.filter((r) => {
    const matchSearch =
      r.guest.toLowerCase().includes(searchText.toLowerCase()) ||
      r.room.toLowerCase().includes(searchText.toLowerCase()) ||
      String(r.id).includes(searchText);

    const matchStatus =
      statusFilter === "All" || r.status === statusFilter;

    const matchDate =
      dateFilter === "" ||
      r.checkin === dateFilter ||
      r.checkout === dateFilter;

    return matchSearch && matchStatus && matchDate;
  });

  return (
    <div className="page-container">
      {/* ==========================
          HEADER
      ========================== */}
      <div className="page-header">
        <h1>Reservations</h1>
        <button className="btn primary">
          <FaPlus /> New Reservation
        </button>
      </div>

      {/* ==========================
          FILTERS
      ========================== */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search reservation..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Checked-In">Checked-In</option>
          <option value="Completed">Completed</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />

        <button className="btn">
          <FaSearch />
        </button>
      </div>

      {/* ==========================
          TABLE
      ========================== */}
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Guest</th>
            <th>Room</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Status</th>
            <th>Total Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredReservations.length === 0 ? (
            <tr>
              <td colSpan="8" className="no-data">
                No reservations found.
              </td>
            </tr>
          ) : (
            filteredReservations.map((r) => (
              <tr key={r.id}>
                <td>#{r.id}</td>
                <td><FaUser /> {r.guest}</td>
                <td><FaBed /> {r.room}</td>
                <td>{r.checkin}</td>
                <td>{r.checkout}</td>
                <td>
                  <span className={`status ${r.status.toLowerCase()}`}>
                    {r.status}
                  </span>
                </td>
                <td>₱ {r.price.toLocaleString()}.00</td>
                <td>
                  <button className="btn small">View</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
