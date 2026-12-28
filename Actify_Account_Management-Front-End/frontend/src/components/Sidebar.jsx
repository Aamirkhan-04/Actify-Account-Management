import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  ChevronDown,
  ChevronRight,
  BriefcaseBusiness,
} from "lucide-react";

function Sidebar() {
  const [accountOpen, setAccountOpen] = useState(true);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <BriefcaseBusiness size={22} />
        </div>
        <span>Actify <small>BUSINESS</small></span>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" className="nav-link">
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>

        <button
          className="nav-link account-toggle"
          onClick={() => setAccountOpen(!accountOpen)}
        >
          <Building2 size={19} />
          <span>Account</span>
          {accountOpen ? (
            <ChevronDown size={17} />
          ) : (
            <ChevronRight size={17} />
          )}
        </button>

        {accountOpen && (
          <div className="submenu">
            <NavLink to="/accounts" className="submenu-link">
              Accounts
            </NavLink>
          </div>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;