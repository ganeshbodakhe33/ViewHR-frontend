import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Table from "../../components/Table";

const MyLeaves = () => {
  const columns = [
    { header: "Leave Type", accessor: "leaveType" },
    { header: "Start Date", accessor: "startDate" },
    { header: "End Date", accessor: "endDate" },
    { header: "Status", accessor: "status" },
  ];

  const data = [
    { leaveType: "Casual", startDate: "2026-02-10", endDate: "2026-02-11", status: "APPROVED" },
    { leaveType: "Sick", startDate: "2026-01-15", endDate: "2026-01-15", status: "PENDING" },
  ];

  return (
    <DashboardLayout>
      <h2>My Leaves</h2>
      <Table columns={columns} data={data} />
    </DashboardLayout>
  );
};

export default MyLeaves;
