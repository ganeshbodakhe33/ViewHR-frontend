import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/form.css";

const ApplyLeave = () => {
  const [form, setForm] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    halfDay: false,
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Leave request submitted!");
    console.log(form);
  };

  return (
    <DashboardLayout>
      <h2>Apply Leave</h2>

      <form className="form-card" onSubmit={handleSubmit}>
        <label>Leave Type</label>
        <select name="leaveType" onChange={handleChange} required>
          <option value="">Select leave type</option>
          <option value="CASUAL">Casual Leave</option>
          <option value="SICK">Sick Leave</option>
          <option value="EARNED">Earned Leave</option>
          <option value="UNPAID">Unpaid Leave</option>
        </select>

        <label>Start Date</label>
        <input type="date" name="startDate" onChange={handleChange} required />

        <label>End Date</label>
        <input type="date" name="endDate" onChange={handleChange} required />

        <label className="checkbox-row">
          <input type="checkbox" name="halfDay" onChange={handleChange} />
          Half Day
        </label>

        <label>Reason</label>
        <textarea name="reason" rows="4" onChange={handleChange} required />

        <button type="submit" className="btn-primary">Submit Leave</button>
      </form>
    </DashboardLayout>
  );
};

export default ApplyLeave;
