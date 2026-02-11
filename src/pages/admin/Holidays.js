import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import Table from "../../components/Table";

const Holidays = () => {
  const columns = [
    { header: "Date", accessor: "date" },
    { header: "Holiday Name", accessor: "name" },
  ];

  const data = [
    { date: "2026-01-26", name: "Republic Day" },
    { date: "2026-08-15", name: "Independence Day" },
  ];

  return (
    <DashboardLayout>
      <h2>Holidays</h2>
      <Table columns={columns} data={data} />
    </DashboardLayout>
  );
};

export default Holidays;
