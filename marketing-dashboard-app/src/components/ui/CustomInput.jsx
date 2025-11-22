const CustomInput = ({ value, onChange, placeholder, name }) => {
  return (
    <input
      className="custom-input"
      value={value}
      name={name}
      onChange={(e) => onChange(name, e.target.value)}
      placeholder={placeholder}
    />
  );
};

export default CustomInput;
