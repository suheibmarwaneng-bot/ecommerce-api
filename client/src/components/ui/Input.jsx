function Input({ type = "text", label, error, className = "", id, ...props }) {
  const inputId = id || props.name || label?.toLowerCase()?.replace(/\s/g, "-");
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-store-text mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={`
          w-full px-4 py-2.5 rounded-xl border bg-white text-store-text
          placeholder-store-muted
          focus:outline-none focus:ring-2 focus:ring-store-primary/30 focus:border-store-primary
          transition-all duration-200
          disabled:opacity-60 disabled:cursor-not-allowed
          ${error ? "border-red-500 focus:ring-red-500/30 focus:border-red-500" : "border-store-border"}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export default Input;
