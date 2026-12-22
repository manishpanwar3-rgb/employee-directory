
import { List } from "react-window";
import EmployeeCard from "./EmployeeCard";

const VirtualizedEmployeeList = ({ employees }) => {
  const Row = ({ index, style }) => (
    <div style={style}>
      <EmployeeCard employee={employees[index]} />
    </div>
  );

  if (!employees.length) {
    return <p>No employees available.</p>;
  }

  return (
    <div className="virtualized-list">
      <List
        rowComponent={Row}
        rowCount={employees.length}
        rowHeight={310}
        rowProps={{}}
        style={{
          height: 650,
          width: "100%",
        }}
      />
    </div>
  );
};

export default VirtualizedEmployeeList;
