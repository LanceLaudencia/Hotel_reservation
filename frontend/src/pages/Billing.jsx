import "./Billing.css";
import { FaMoneyBill, FaSearch } from "react-icons/fa";

export default function Billing() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Billing</h1>
      </div>

      <div className="filters">
        <input type="text" placeholder="Search invoice..." />
        <select>
          <option>All Status</option>
          <option>Paid</option>
          <option>Unpaid</option>
        </select>
        <button className="btn"><FaSearch /></button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Reservation ID</th>
            <th>Guest</th>
            <th>Date Issued</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>INV-2025-001</td>
            <td>#1024</td>
            <td>John Doe</td>
            <td>2025-01-12</td>
            <td>₱ 3,500.00</td>
            <td><span className="status paid">Paid</span></td>
            <td><button className="btn small">View</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
