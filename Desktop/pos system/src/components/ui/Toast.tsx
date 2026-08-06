import { useEffect } from "react";
import { CheckCircle, X, Info } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

const config = {
  success: { cls: "bg-emerald-50 border-emerald-200 text-emerald-800", icon: <CheckCircle size={16} /> },
  error:   { cls: "bg-red-50 border-red-200 text-red-800",             icon: <X size={16} /> },
  info:    { cls: "bg-blue-50 border-blue-200 text-blue-800",          icon: <Info size={16} /> },
};

export function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const { cls, icon } = config[type];
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg text-sm font-medium ${cls}`}>
      {icon}
      {message}
    </div>
  );
}
