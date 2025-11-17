import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function PrivateLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main-content">
        <TopBar />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}
