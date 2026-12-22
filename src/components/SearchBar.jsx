
import { Search, Filter } from "lucide-react";

const SearchBar = ({
  search,
  setSearch,
  department,
  setDepartment,
}) => {
  const departments = [
    "All",
    "Engineering",
    "Design",
    "Human Resources",
    "Marketing",
    "Finance",
  ];

  return (
    <div className="search-section">
      <div className="search-input-wrapper">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search employees by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-wrapper">
        <Filter size={19} />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept === "All" ? "All Departments" : dept}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchBar;
