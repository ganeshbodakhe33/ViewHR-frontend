import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Table from "../../components/Table";

const ManageUsers = () => {
  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Role", accessor: "role" },
  ];

  const data = [
    { name: "Ganesh Bodakhe", email: "ganesh@test.com", role: "EMPLOYEE" },
    { name: "Rohit Sharma", email: "rohit@test.com", role: "MANAGER" },
    { name: "Admin User", email: "admin@test.com", role: "ADMIN" },
  ];

  const handleEdit = (row) => {
    alert(`Edit user: ${row.name}`);
  };

  const handleDelete = (row) => {
    alert(`Delete user: ${row.name}`);
  };

  return (
    <DashboardLayout>
      <h2>Manage Users</h2>
      <Table
        columns={columns}
        data={data}
        actions={(row) => (
          <>
            <button className="btn-edit" onClick={() => handleEdit(row)}>Edit</button>
            <button className="btn-delete" onClick={() => handleDelete(row)}>Delete</button>
          </>
        )}
      />
    </DashboardLayout>
  );
};

export default ManageUsers;
