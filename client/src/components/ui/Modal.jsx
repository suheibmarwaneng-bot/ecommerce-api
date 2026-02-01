function Modal({ isOpen, onClose, title, children, className = "" }) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-2xl shadow-card-hover w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-store-border">
          <h2 className="text-lg font-semibold text-store-text">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-store-muted hover:bg-store-bg hover:text-store-text transition-colors"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
