
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Mail, Phone, MapPin, Calendar } from "lucide-react";
import useEmployeeStore from "../store/employeeStore";

const EmployeeDetails = () => {
  const { id } = useParams();

  const employee = useEmployeeStore((state) =>
    state.employees.find(
      (emp) => emp.id === Number(id)
    )
  );

  if (!employee) {
    return (
      <div className="empty-state">
        <h2>Employee Not Found</h2>
        <Link to="/employees" className="details-button">
          Back to Employees
        </Link>
      </div>
    );
  }

  return (
    <div className="page-content">
      <Link to="/employees" className="back-link">
        <ArrowLeft size={18} />
        Back to Employees
      </Link>

      <div className="details-card">
        <div className="details-header">
          <img
            src={employee.avatar}
            alt={employee.name}
            className="details-avatar"
          />

          <div>
            <h1>{employee.name}</h1>
            <p>{employee.designation}</p>
            <span className="department-badge">
              {employee.department}
            </span>
          </div>
        </div>

        <div className="details-section">
          <h3>Employee Information</h3>

          <div className="details-grid">
            <p>
              <Mail size={18} />
              <span>{employee.email}</span>
            </p>

            <p>
              <Phone size={18} />
              <span>{employee.phone}</span>
            </p>

            <p>
              <MapPin size={18} />
              <span>{employee.location}</span>
            </p>

            <p>
              <Calendar size={18} />
              <span>Joined: {employee.joiningDate}</span>
            </p>
          </div>
        </div>

        <div className="details-section">
          <h3>Experience</h3>
          <p>{employee.experience}</p>
        </div>

        <div className="details-section">
          <h3>About Employee</h3>
          <p>{employee.bio}</p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
