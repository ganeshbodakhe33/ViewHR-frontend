import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Table from "../../components/Table";

const Approvals = () => {
  const columns = [
    { header: "Employee", accessor: "employee" },
    { header: "Leave Type", accessor: "leaveType" },
    { header: "Dates", accessor: "dates" },
    { header: "Reason", accessor: "reason" },
  ];

  const data = [
    { employee: "Rohit Sharma", leaveType: "Casual", dates: "2026-02-12 to 2026-02-13", reason: "Family function" },
    { employee: "Anita Desai", leaveType: "Sick", dates: "2026-02-05 to 2026-02-05", reason: "Fever" },
  ];

  const handleApprove = (row) => {
    alert(`Approved leave for ${row.employee}`);
  };

  const handleReject = (row) => {
    alert(`Rejected leave for ${row.employee}`);
  };

  return (
    <DashboardLayout>
      <h2>Pending Approvals</h2>
      <Table
        columns={columns}
        data={data}
        actions={(row) => (
          <>
            <button className="btn-approve" onClick={() => handleApprove(row)}>Approve</button>
            <button className="btn-reject" onClick={() => handleReject(row)}>Reject</button>
          </>
        )}
      />
    </DashboardLayout>
  );
};

export default Approvals;
