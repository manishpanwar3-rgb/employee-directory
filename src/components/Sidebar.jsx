
import { NavLink } from "react-router-dom";
import {
  Users,
  Heart,
  LayoutDashboard,
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        MENU
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/employees"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Users size={19} />
          <span>Employees</span>
        </NavLink>

        <NavLink
          to="/favourites"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Heart size={19} />
          <span>Favourites</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        PeopleHub v1.0
      </div>
    </aside>
  );
};

export default Sidebar;
