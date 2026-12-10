const Input = (props) => {
  const {
    type = "twxt",
    placeholder = "Enter your data",
    onChange,
    value,
    onBlur
  } = props;
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      value={value}
      onBlur={onBlur}
    />
  );
};

export default Input;
