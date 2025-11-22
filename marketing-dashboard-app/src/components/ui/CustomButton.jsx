const CustomButton = ({ children, onClick, active, ...rest }) => (
  <button className={`custom-button ${active ? "active" : ""}`} onClick={onClick} {...rest}>
    {children}
  </button>
);

export default CustomButton;
