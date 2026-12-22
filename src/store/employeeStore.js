
import { create } from "zustand";
import employeesData from "../data/employees";

const useEmployeeStore = create((set) => ({
  employees: employeesData,
  favourites: [],

  addEmployee: (employee) =>
    set((state) => ({
      employees: [
        ...state.employees,
        { ...employee, id: Date.now() },
      ],
    })),

  deleteEmployee: (id) =>
    set((state) => ({
      employees: state.employees.filter(
        (employee) => employee.id !== id
      ),
      favourites: state.favourites.filter(
        (favId) => favId !== id
      ),
    })),

  toggleFavourite: (id) =>
    set((state) => ({
      favourites: state.favourites.includes(id)
        ? state.favourites.filter((favId) => favId !== id)
        : [...state.favourites, id],
    })),
}));

export default useEmployeeStore;
