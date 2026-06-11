const variants = {
  gold: "bg-gold text-black whitespace-nowrap shadow-gold hover:cursor-pointer ",
  outline:
    "bg-light-gold text-white whitespace-nowrap border border-[#A69D98] hover:cursor-pointer ",
};

const baseStyles =
  "rounded-lg py-4 px-8 transition-colors duration-300 ease-in-out button-shimmer";

export default function Button({
  type = "button",
  variant = "gold",
  className = "",
  children,
  onClick,
}) {
  const buttonClass = `${baseStyles} ${variants[variant] || variants.gold} ${className}`;

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      onTouchStart={onClick}
    >
      <span>{children}</span>
    </button>
  );
}
