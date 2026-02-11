import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Table from "../../components/Table";

const ManageLeaveTypes = () => {
  const columns = [
    { header: "Leave Type", accessor: "name" },
    { header: "Yearly Limit", accessor: "limit" },
    { header: "Carry Forward", accessor: "carryForward" },
  ];

  const data = [
    { name: "Casual", limit: 12, carryForward: "No" },
    { name: "Sick", limit: 10, carryForward: "No" },
    { name: "Earned", limit: 15, carryForward: "Yes" },
  ];

  const handleEdit = (row) => {
    alert(`Edit leave type: ${row.name}`);
  };

  return (
    <DashboardLayout>
      <h2>Manage Leave Types</h2>
      <Table
        columns={columns}
        data={data}
        actions={(row) => (
          <button className="btn-edit" onClick={() => handleEdit(row)}>Edit</button>
        )}
      />
    </DashboardLayout>
  );
};

export default ManageLeaveTypes;
