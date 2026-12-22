
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import EmployeeCard from "../components/EmployeeCard";
import useEmployeeStore from "../store/employeeStore";

const Favourites = () => {
  const employees = useEmployeeStore((state) => state.employees);
  const favourites = useEmployeeStore((state) => state.favourites);

  const favouriteEmployees = employees.filter((employee) =>
    favourites.includes(employee.id)
  );

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Favourite Employees</h1>
          <p>Your saved employees.</p>
        </div>
      </div>

      {favouriteEmployees.length > 0 ? (
        <div className="employee-grid">
          {favouriteEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={40} />
          <h2>No Favourite Employees</h2>
          <p>Add employees to your favourites to see them here.</p>
          <Link to="/employees" className="details-button">
            Browse Employees
          </Link>
        </div>
      )}
    </div>
  );
};

export default Favourites;
