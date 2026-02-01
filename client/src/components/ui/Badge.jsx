function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default: "bg-store-border/60 text-store-text",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    error: "bg-red-100 text-red-700",
    primary: "bg-store-primary/10 text-store-primary",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
