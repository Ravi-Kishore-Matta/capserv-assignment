import { useState } from "react";
import LoanTable from "../components/LoanTable";
import { loansData } from "../data/mockData";

const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredLoans = loansData.filter((loan) => {
    const matchName = loan.customerName
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchStatus = status === "All" || loan.status === status;
    return matchName && matchStatus;
  });

  return (
    <div
      style={{
        padding: "24px",
        backgroundColor: "#f3f4f6",
        minHeight: "100vh"
      }}
    >
      {/* Header */}
      <h2
        style={{
          fontSize: "22px",
          fontWeight: "700",
          marginBottom: "20px",
          color: "#111827"
        }}
      >
        Loan Management Dashboard
      </h2>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "20px",
          flexWrap: "wrap"
        }}
      >
        {/* Search */}
        <input
          placeholder="Search by customer name"
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: "1",
            minWidth: "220px",
            padding: "12px 14px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
            outline: "none",
            fontSize: "14px"
          }}
          onFocus={(e) =>
            (e.target.style.border = "1px solid #2563eb")
          }
          onBlur={(e) =>
            (e.target.style.border = "1px solid #d1d5db")
          }
        />

        {/* Status Filter */}
        <select
          onChange={(e) => setStatus(e.target.value)}
          style={{
            minWidth: "160px",
            padding: "12px 14px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
            fontSize: "14px",
            outline: "none",
            backgroundColor: "#ffffff",
            cursor: "pointer"
          }}
        >
          <option value="All">All Status</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Table */}
      <LoanTable loans={filteredLoans} />
    </div>
  );
};

export default Dashboard;
