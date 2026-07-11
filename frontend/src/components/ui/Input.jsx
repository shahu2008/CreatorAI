function Input({
  type = "text",
  placeholder = "",
  value,
  onChange,
  className = "",
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`
        w-full
        rounded-xl
        border
        border-white/10
        bg-white/5
        px-4
        py-3
        text-white
        placeholder:text-gray-400
        outline-none
        transition-all
        duration-300
        focus:border-violet-500
        focus:ring-2
        focus:ring-violet-500/20
        ${className}
      `}
    />
  );
}

export default Input;