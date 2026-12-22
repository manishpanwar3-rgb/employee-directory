
import { useEffect, useState } from "react";
import useEmployeeStore from "../store/employeeStore";

const useEmployees = () => {
  const employees = useEmployeeStore((state) => state.employees);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setLoading(false);
      } catch (err) {
        setError("Failed to load employees");
        setLoading(false);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return {
    employees,
    loading,
    error,
  };
};

export default useEmployees;
