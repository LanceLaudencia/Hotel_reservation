import "./Reports.css";
import { FaChartLine, FaPrint, FaFileExport } from "react-icons/fa";

export default function Reports() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Reports</h1>
      </div>

      <div className="filters">
        <select>
          <option>Reservation Report</option>
          <option>Revenue Report</option>
          <option>Room Occupancy Report</option>
          <option>Billing Report</option>
        </select>

        <input type="date" />
        <input type="date" />

        <button className="btn primary"><FaChartLine /> Generate</button>
        <button className="btn"><FaPrint /></button>
        <button className="btn"><FaFileExport /></button>
      </div>

      <div className="report-container">
        <h2>Report Preview</h2>
        <p>Select filters and click "Generate" to view the report.</p>
      </div>
    </div>
  );
}
