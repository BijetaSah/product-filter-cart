function Button({ style, children, onClick, icon }) {
  return (
    <button
      className={`bg-brand-green text-white py-3 hover:bg-brand-green/95 font-semibold rounded-sm cursor-pointer mt-auto flex items-center justify-center text-sm ${style ? style : ""}`}
      onClick={onClick}
    >
      {icon && icon}
      {children}
    </button>
  );
}
export default Button;
