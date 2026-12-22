
import { useReducer } from "react";

const initialState = {
  name: "",
  email: "",
  department: "Engineering",
  designation: "",
  location: "",
};

const formReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
};

const EmployeeForm = ({ onAdd, onClose }) => {
  const [formData, dispatch] = useReducer(
    formReducer,
    initialState
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.designation.trim() ||
      !formData.location.trim()
    ) {
      return;
    }

    onAdd({
      ...formData,
      phone: "Not provided",
      joiningDate: new Date().toISOString().split("T")[0],
      experience: "New Employee",
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      bio: "Newly added employee.",
    });

    dispatch({ type: "RESET" });
    onClose();
  };

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  return (
    <div className="form-overlay">
      <form className="employee-form" onSubmit={handleSubmit}>
        <h2>Add New Employee</h2>

        <input
          name="name"
          placeholder="Employee Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
        >
          <option>Engineering</option>
          <option>Design</option>
          <option>Human Resources</option>
          <option>Marketing</option>
          <option>Finance</option>
        </select>

        <input
          name="designation"
          placeholder="Designation"
          value={formData.designation}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <div className="form-actions">
          <button type="submit" className="primary-button">
            Add Employee
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
