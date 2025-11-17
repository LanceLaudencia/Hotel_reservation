import "./Dashboard.css";
import {
  FaUsers,
  FaBed,
  FaChartLine,
  FaClipboardList,
} from "react-icons/fa";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  // Sample Data — replace with API later
  const revenueData = [
    { day: "Mon", revenue: 8200 },
    { day: "Tue", revenue: 9000 },
    { day: "Wed", revenue: 7500 },
    { day: "Thu", revenue: 11000 },
    { day: "Fri", revenue: 12500 },
    { day: "Sat", revenue: 13800 },
    { day: "Sun", revenue: 10200 },
  ];

  const occupancyData = [
    { room: "Single", occupied: 22 },
    { room: "Double", occupied: 15 },
    { room: "Suite", occupied: 8 },
  ];

  const reservationsData = [
    { month: "Jan", reservations: 80 },
    { month: "Feb", reservations: 95 },
    { month: "Mar", reservations: 110 },
    { month: "Apr", reservations: 130 },
    { month: "May", reservations: 160 },
    { month: "Jun", reservations: 145 },
  ];

  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard Overview</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="icon-box guests">
            <FaUsers />
          </div>
          <div>
            <h3>Total Guests</h3>
            <p className="stat-number">128</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="icon-box reservations">
            <FaClipboardList />
          </div>
          <div>
            <h3>Total Reservations</h3>
            <p className="stat-number">52</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="icon-box rooms">
            <FaBed />
          </div>
          <div>
            <h3>Available Rooms</h3>
            <p className="stat-number">34</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="icon-box revenue">
            <FaChartLine />
          </div>
          <div>
            <h3>Today's Revenue</h3>
            <p className="stat-number">$12,480</p>
          </div>
        </div>
      </div>

      <h2 className="section-title">Analytics</h2>

      <div className="charts-grid">

        {/* Revenue Chart */}
        <div className="chart-card">
          <h3>Revenue (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#4A90E2" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Occupancy Chart */}
        <div className="chart-card">
          <h3>Room Occupancy</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={occupancyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="room" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="occupied" fill="#50C878" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Reservation Trend */}
        <div className="chart-card wide">
          <h3>Reservation Trend (6 months)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={reservationsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="reservations"
                fill="#F5A623"
                stroke="#F5A623"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}
