const Button = (props) => {
  const { onClick = () => {}, variant, children, type="button" } = props;
  return (
    <button
      className={`h-10 px-6 font-semibold rounded-md ${props.variant} text-white`}
      type={type}
      onClick={onClick}
    >
      {props.children}
    </button>
  );
}; 

export default Button;