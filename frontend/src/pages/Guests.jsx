import { useState } from "react";
import "./Guests.css";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export default function Guests() {
  const [guests, setGuests] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", phone: "+1 555-1234", nationality: "USA" },
    { id: 2, name: "Ana Cruz", email: "ana@example.com", phone: "+63 912-345-6789", nationality: "Philippines" },
  ]);

  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingGuest, setEditingGuest] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Pagination
  const rowsPerPage = 5;
  const [page, setPage] = useState(1);

  // Sorting Logic
  const sortedGuests = [...guests].sort((a, b) => {
    let v1 = a[sortField].toString().toLowerCase();
    let v2 = b[sortField].toString().toLowerCase();

    if (sortDirection === "asc") return v1 > v2 ? 1 : -1;
    return v1 < v2 ? 1 : -1;
  });

  // Searching
  const filteredGuests = sortedGuests.filter(
    g =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.email.toLowerCase().includes(search.toLowerCase()) ||
      g.phone.includes(search)
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredGuests.length / rowsPerPage);
  const paginatedGuests = filteredGuests.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  // Add Guest
  const addGuest = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const newGuest = {
      id: guests.length + 1,
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      nationality: form.get("nationality"),
    };

    setGuests([...guests, newGuest]);
    setShowAddModal(false);
  };

  // Edit Guest
  const updateGuest = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const updated = guests.map(g =>
      g.id === editingGuest.id
        ? {
            ...g,
            name: form.get("name"),
            email: form.get("email"),
            phone: form.get("phone"),
            nationality: form.get("nationality"),
          }
        : g
    );

    setGuests(updated);
    setShowEditModal(false);
  };

  // Delete Guest
  const deleteGuest = () => {
    setGuests(guests.filter(g => g.id !== deleteId));
    setShowDeleteModal(false);
  };

  return (
    <div className="guests-page">

      {/* Header */}
      <div className="guests-header">
        <h1>Guests</h1>
        <button className="add-btn" onClick={() => setShowAddModal(true)}>
          <FaPlus /> Add Guest
        </button>
      </div>

      {/* Search + Sort */}
      <div className="guests-toolbar">
        <input
          className="search-box"
          placeholder="Search guests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="sort-box"
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
        >
          <option value="name">Sort by Name</option>
          <option value="email">Sort by Email</option>
          <option value="phone">Sort by Phone</option>
        </select>

        <select
          className="sort-box"
          value={sortDirection}
          onChange={(e) => setSortDirection(e.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="guests-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Nationality</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedGuests.map((g, index) => (
              <tr key={g.id}>
                <td>{index + 1 + (page - 1) * rowsPerPage}</td>
                <td>{g.name}</td>
                <td>{g.email}</td>
                <td>{g.phone}</td>
                <td>{g.nationality}</td>
                <td>
                  <button
                    className="table-btn edit"
                    onClick={() => {
                      setEditingGuest(g);
                      setShowEditModal(true);
                    }}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="table-btn delete"
                    onClick={() => {
                      setDeleteId(g.id);
                      setShowDeleteModal(true);
                    }}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>

          <span>{page} / {totalPages}</span>

          <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      </div>


      {/* Add Guest Modal */}
      {showAddModal && (
        <div className="modal-wrapper">
          <div className="modal-box">
            <h2>Add Guest</h2>

            <form onSubmit={addGuest}>
              <input name="name" placeholder="Full Name" required />
              <input name="email" placeholder="Email" required />
              <input name="phone" placeholder="Phone" required />
              <input name="nationality" placeholder="Nationality" required />

              <div className="modal-actions">
                <button type="button" className="cancel" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button className="save">Save</button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Edit Guest Modal */}
      {showEditModal && (
        <div className="modal-wrapper">
          <div className="modal-box">
            <h2>Edit Guest</h2>

            <form onSubmit={updateGuest}>
              <input name="name" defaultValue={editingGuest.name} required />
              <input name="email" defaultValue={editingGuest.email} required />
              <input name="phone" defaultValue={editingGuest.phone} required />
              <input name="nationality" defaultValue={editingGuest.nationality} required />

              <div className="modal-actions">
                <button type="button" className="cancel" onClick={() => setShowEditModal(false)}>Cancel</button>
                <button className="save">Update</button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {showDeleteModal && (
        <div className="modal-wrapper">
          <div className="modal-box small">
            <h3>Delete Guest</h3>
            <p>Are you sure you want to delete this guest?</p>

            <div className="modal-actions">
              <button className="cancel" onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button className="delete" onClick={deleteGuest}>Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
