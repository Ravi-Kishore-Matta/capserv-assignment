const Button = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "12px",
        background: "linear-gradient(135deg, #2563eb, #1e40af)",
        color: "#fff",
        fontSize: "15px",
        fontWeight: "600",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(37,99,235,0.25)",
        transition: "all 0.3s ease"
      }}
      onMouseOver={(e) =>
        (e.target.style.background =
          "linear-gradient(135deg, #1e40af, #1d4ed8)")
      }
      onMouseOut={(e) =>
        (e.target.style.background =
          "linear-gradient(135deg, #2563eb, #1e40af)")
      }
    >
      {text}
    </button>
  );
};

export default Button;
