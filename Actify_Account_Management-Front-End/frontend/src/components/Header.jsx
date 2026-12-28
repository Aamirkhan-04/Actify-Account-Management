import { Bell, ChevronRight, UserCircle } from "lucide-react";
import { useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  const pageTitle =
    location.pathname === "/accounts" ? "Accounts" : "Dashboard";

  return (
    <header className="top-header">
      <div>
        <h2>{pageTitle}</h2>
        <div className="breadcrumb">
          <span>Actify Business</span>
          <ChevronRight size={14} />
          <span>{pageTitle}</span>
        </div>
      </div>

      <div className="header-actions">
        <button className="notification-button">
          <Bell size={20} />
        </button>

        <div className="admin-profile">
          <UserCircle size={35} />
          <div>
            <strong>Admin</strong>
            <span>admin@actify.com</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;