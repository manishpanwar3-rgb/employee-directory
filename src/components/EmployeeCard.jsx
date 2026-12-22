
import React from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, MapPin, Mail } from "lucide-react";
import useEmployeeStore from "../store/employeeStore";

const EmployeeCard = ({ employee }) => {
  const { favourites, toggleFavourite, deleteEmployee } =
    useEmployeeStore();

  const isFavourite = favourites.includes(employee.id);

  return (
    <div className="employee-card">
      <div className="employee-card-top">
        <img
          src={employee.avatar}
          alt={employee.name}
          className="employee-avatar"
        />

        <button
          className={`favourite-button ${isFavourite ? "favourite-active" : ""}`}
          onClick={() => toggleFavourite(employee.id)}
          title="Toggle Favourite"
        >
          <Heart size={19} fill={isFavourite ? "currentColor" : "none"} />
        </button>
      </div>

      <h3>{employee.name}</h3>
      <p className="employee-designation">
        {employee.designation}
      </p>

      <span className="department-badge">
        {employee.department}
      </span>

      <div className="employee-info">
        <p>
          <Mail size={15} />
          {employee.email}
        </p>

        <p>
          <MapPin size={15} />
          {employee.location}
        </p>
      </div>

      <div className="employee-card-actions">
        <Link
          to={`/employees/${employee.id}`}
          className="details-button"
        >
          View Details
        </Link>

        <button
          className="delete-button"
          onClick={() => deleteEmployee(employee.id)}
          title="Delete Employee"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </div>
  );
};

export default React.memo(EmployeeCard);
