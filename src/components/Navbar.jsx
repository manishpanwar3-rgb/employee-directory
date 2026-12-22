
import { Sun, Moon, Users } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Users size={26} />
        <h2>PeopleHub</h2>
      </div>

      <div className="navbar-actions">
        <span className="navbar-label">
          Employee Management
        </span>

        <button
          className="theme-button"
          onClick={toggleTheme}
          title="Toggle Theme"
        >
          {theme === "light" ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
