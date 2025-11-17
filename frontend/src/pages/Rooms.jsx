import "./Rooms.css";
import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { FaBed, FaCheckCircle, FaTimesCircle, FaTools, FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modals
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  // Room states
  const [newRoom, setNewRoom] = useState({
    room_number: "",
    type: "",
    capacity: "",
    price: "",
    status: "Available",
  });

  const [selectedRoom, setSelectedRoom] = useState(null);

  // ====================================
  // FETCH ROOMS
  // ====================================
  const loadRooms = () => {
    axiosClient
      .get("/api/Rooms") // <-- FIXED
      .then((res) => setRooms(res.data.rooms))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadRooms();
  }, []);

  // ====================================
  // FILTER ROOMS
  // ====================================
  const filteredRooms = rooms.filter((r) => {
    const matchSearch =
      r.room_number.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase());

    const matchStatus = statusFilter === "All" || r.status === statusFilter;

    return matchSearch && matchStatus;
  });

  const renderStatus = (status) => {
    switch (status) {
      case "Available":
        return <span className="status available"><FaCheckCircle /> {status}</span>;
      case "Occupied":
        return <span className="status occupied"><FaTimesCircle /> {status}</span>;
      case "Maintenance":
        return <span className="status maintenance"><FaTools /> {status}</span>;
      default:
        return status;
    }
  };

  // ====================================
  // ADD ROOM
  // ====================================
  const handleAddRoom = () => {
    axiosClient
      .post("/api/Rooms/create", newRoom) // <-- FIXED
      .then(() => {
        loadRooms();
        setShowAdd(false);
      })
      .catch(console.error);
  };

  // ====================================
  // EDIT ROOM
  // ====================================
  const handleEditRoom = () => {
    axiosClient
      .put(`/api/Rooms/update/${selectedRoom.id}`, selectedRoom) // <-- FIXED
      .then(() => {
        loadRooms();
        setShowEdit(false);
      })
      .catch(console.error);
  };

  // ====================================
  // DELETE ROOM
  // ====================================
  const handleDeleteRoom = () => {
    axiosClient
      .delete(`/api/Rooms/delete/${selectedRoom.id}`) // <-- FIXED
      .then(() => {
        loadRooms();
        setShowDelete(false);
      })
      .catch(console.error);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Rooms</h1>
        <button className="btn primary" onClick={() => setShowAdd(true)}>
          <FaPlus /> Add Room
        </button>
      </div>

      {/* FILTERS */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search room number or type…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Room</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredRooms.length === 0 ? (
            <tr><td colSpan="6" className="no-data">No rooms found.</td></tr>
          ) : (
            filteredRooms.map((room) => (
              <tr key={room.id}>
                <td><FaBed /> {room.room_number}</td>
                <td>{room.type}</td>
                <td>{room.capacity}</td>
                <td>₱ {Number(room.price).toLocaleString()}</td>
                <td>{renderStatus(room.status)}</td>
                <td>
                  <button
                    className="btn small edit"
                    onClick={() => { setSelectedRoom(room); setShowEdit(true); }}>
                    <FaEdit />
                  </button>

                  <button
                    className="btn small delete"
                    onClick={() => { setSelectedRoom(room); setShowDelete(true); }}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ============================ ADD MODAL ============================ */}
      {showAdd && (
        <div className="modal">
          <div className="modal-content">
            <h2>Add Room</h2>

            <input
              type="text"
              placeholder="Room Number"
              value={newRoom.room_number}
              onChange={(e) =>
                setNewRoom({ ...newRoom, room_number: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Room Type"
              value={newRoom.type}
              onChange={(e) => setNewRoom({ ...newRoom, type: e.target.value })}
            />

            <input
              type="number"
              placeholder="Capacity"
              value={newRoom.capacity}
              onChange={(e) =>
                setNewRoom({ ...newRoom, capacity: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Price"
              value={newRoom.price}
              onChange={(e) =>
                setNewRoom({ ...newRoom, price: e.target.value })
              }
            />

            <select
              value={newRoom.status}
              onChange={(e) =>
                setNewRoom({ ...newRoom, status: e.target.value })
              }
            >
              <option>Available</option>
              <option>Occupied</option>
              <option>Maintenance</option>
            </select>

            <div className="modal-actions">
              <button className="btn primary" onClick={handleAddRoom}>Add</button>
              <button className="btn" onClick={() => setShowAdd(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ============================ EDIT MODAL ============================ */}
      {showEdit && selectedRoom && (
        <div className="modal">
          <div className="modal-content">
            <h2>Edit Room</h2>

            <input
              type="text"
              value={selectedRoom.room_number}
              onChange={(e) =>
                setSelectedRoom({ ...selectedRoom, room_number: e.target.value })
              }
            />

            <input
              type="text"
              value={selectedRoom.type}
              onChange={(e) =>
                setSelectedRoom({ ...selectedRoom, type: e.target.value })
              }
            />

            <input
              type="number"
              value={selectedRoom.capacity}
              onChange={(e) =>
                setSelectedRoom({ ...selectedRoom, capacity: e.target.value })
              }
            />

            <input
              type="number"
              value={selectedRoom.price}
              onChange={(e) =>
                setSelectedRoom({ ...selectedRoom, price: e.target.value })
              }
            />

            <select
              value={selectedRoom.status}
              onChange={(e) =>
                setSelectedRoom({ ...selectedRoom, status: e.target.value })
              }
            >
              <option>Available</option>
              <option>Occupied</option>
              <option>Maintenance</option>
            </select>

            <div className="modal-actions">
              <button className="btn primary" onClick={handleEditRoom}>Save</button>
              <button className="btn" onClick={() => setShowEdit(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ============================ DELETE MODAL ============================ */}
      {showDelete && selectedRoom && (
        <div className="modal">
          <div className="modal-content">
            <h2>Delete Room</h2>
            <p>Are you sure you want to delete <b>{selectedRoom.room_number}</b>?</p>

            <div className="modal-actions">
              <button className="btn delete" onClick={handleDeleteRoom}>Delete</button>
              <button className="btn" onClick={() => setShowDelete(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
