function Card({
  children,
  className = "",
  padding = true,
  hover = false,
  ...props
}) {
  return (
    <div
      className={`
        bg-white rounded-2xl border border-store-border shadow-card
        transition-all duration-200
        ${padding ? "p-5" : ""}
        ${hover ? "hover:shadow-card-hover hover:border-store-primary/20" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
