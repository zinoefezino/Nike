const Button = ({
  label,
  iconURL,
  backgroundColor,
  textColor,
  borderColor,
  fullWidth,
}) => {
  return (
    <button
      className={`flex justify-center items-center gap-2 px-7 py-4 border text-lg leading-none rounded-full cursor-pointer ${
        backgroundColor || "bg-red-400"
      } ${textColor || "text-white"} ${borderColor || "border-red-400"}`}
      style={{ width: fullWidth ? "100%" : "auto" }}
    >
      {label}
      {iconURL && (
        <img
          src={iconURL}
          alt="arrow right icon"
          className="ml-2 rounded-full w-5 h-5"
        />
      )}
    </button>
  );
};

export default Button;
