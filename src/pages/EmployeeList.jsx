
import { useMemo, useState } from "react";
import EmployeeCard from "../components/EmployeeCard";
import SearchBar from "../components/SearchBar";
import EmployeeForm from "../components/EmployeeForm";
import Loader from "../components/Loader";
import useEmployees from "../hooks/useEmployees";
import useDebounce from "../hooks/useDebounce";
import useEmployeeStore from "../store/employeeStore";

const EmployeeList = () => {
  const { employees, loading, error } = useEmployees();

  const addEmployee = useEmployeeStore(
    (state) => state.addEmployee
  );

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const debouncedSearch = useDebounce(search, 400);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.name
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase()) ||
        employee.email
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase());

      const matchesDepartment =
        department === "All" ||
        employee.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, debouncedSearch, department]);

  const departmentCount = useMemo(() => {
    return new Set(employees.map((emp) => emp.department)).size;
  }, [employees]);

  if (loading) {
    return <Loader message="Loading employees..." />;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Employee Directory</h1>
          <p>Manage and view your organization employees.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          + Add Employee
        </button>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <span>Total Employees</span>
          <h2>{employees.length}</h2>
        </div>

        <div className="stat-card">
          <span>Departments</span>
          <h2>{departmentCount}</h2>
        </div>

        <div className="stat-card">
          <span>Showing Employees</span>
          <h2>{filteredEmployees.length}</h2>
        </div>
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
        department={department}
        setDepartment={setDepartment}
      />

      <div className="employee-grid">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
            />
          ))
        ) : (
          <div className="empty-state">
            <h3>No Employees Found</h3>
            <p>Try changing your search or department filter.</p>
          </div>
        )}
      </div>

      {showForm && (
        <EmployeeForm
          onAdd={addEmployee}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default EmployeeList;
