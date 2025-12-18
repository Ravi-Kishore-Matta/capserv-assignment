const InputField = ({ type, placeholder, value, onChange }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        padding: "12px 14px",
        marginBottom: "12px",
        fontSize: "14px",
        borderRadius: "6px",
        border: "1px solid #d1d5db",
        outline: "none",
        backgroundColor: "#ffffff",
        transition: "all 0.3s ease",
        boxSizing: "border-box"
      }}
      onFocus={(e) => {
        e.target.style.border = "1px solid #2563eb";
        e.target.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.15)";
      }}
      onBlur={(e) => {
        e.target.style.border = "1px solid #d1d5db";
        e.target.style.boxShadow = "none";
      }}
    />
  );
};

export default InputField;
