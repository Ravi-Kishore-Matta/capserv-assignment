const LoanTable = ({ loans }) => {
  return (
    <div style={{ overflowX: "auto", marginTop: "20px" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "14px",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)"
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor: "#2563eb",
              color: "#ffffff",
              textAlign: "left"
            }}
          >
            <th style={thStyle}>Customer Name</th>
            <th style={thStyle}>Loan Type</th>
            <th style={thStyle}>Amount</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>

        <tbody>
          {loans.length > 0 ? (
            loans.map((loan, index) => (
              <tr
                key={loan.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9fafb" : "#ffffff"
                }}
              >
                <td style={tdStyle}>{loan.customerName}</td>
                <td style={tdStyle}>{loan.loanType}</td>
                <td style={tdStyle}>₹ {loan.amount}</td>
                <td
                  style={{
                    ...tdStyle,
                    fontWeight: "600",
                    color:
                      loan.status === "Approved"
                        ? "#16a34a"
                        : loan.status === "Pending"
                        ? "#ca8a04"
                        : "#dc2626"
                  }}
                >
                  {loan.status}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                style={{
                  textAlign: "center",
                  padding: "20px",
                  color: "#6b7280"
                }}
              >
                No loans found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// 🔹 Reusable Styles
const thStyle = {
  padding: "12px 16px",
  fontWeight: "600",
  fontSize: "14px"
};

const tdStyle = {
  padding: "12px 16px",
  borderBottom: "1px solid #e5e7eb"
};

export default LoanTable;
