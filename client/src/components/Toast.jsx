import { useEffect } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";

function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  const config = {
    success: {
      icon: CheckCircle,
      bg: "bg-emerald-50 border-emerald-200",
      iconClass: "text-emerald-600",
    },
    error: {
      icon: XCircle,
      bg: "bg-red-50 border-red-200",
      iconClass: "text-red-600",
    },
    info: {
      icon: Info,
      bg: "bg-blue-50 border-blue-200",
      iconClass: "text-blue-600",
    },
  };

  const { icon: Icon, bg, iconClass } = config[type] || config.success;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border shadow-card-hover animate-in ${bg}`}
      role="alert"
    >
      <Icon className={`w-5 h-5 shrink-0 ${iconClass}`} />
      <p className="text-sm font-medium text-store-text pr-2">{message}</p>
      <button
        type="button"
        onClick={onClose}
        className="p-1.5 rounded-lg text-store-muted hover:bg-black/5 hover:text-store-text transition-all duration-200"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export default Toast;
