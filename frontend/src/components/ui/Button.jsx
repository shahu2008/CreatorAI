function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
}) {
  const variants = {
    primary:
      "bg-violet-600 text-white hover:bg-violet-500",

    secondary:
      "bg-white/10 text-white hover:bg-white/20",

    outline:
      "border border-white/20 text-white hover:bg-white/10",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        rounded-xl
        px-5
        py-3
        font-medium
        transition-all
        duration-300
        hover:scale-105
        ${variants[variant]}
      `}
    >
      {children}
    </button>
  );
}

export default Button;