import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, AlertCircle, Loader2 } from "lucide-react";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants: Record<string, { icon: any; label: string; style: string }> = {
    pending: {
      icon: Clock,
      label: "Pending",
      style: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
    },
    processing: {
      icon: Loader2,
      label: "Processing",
      style: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800",
    },
    completed: {
      icon: CheckCircle2,
      label: "Completed",
      style: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
    },
    failed: {
      icon: AlertCircle,
      label: "Failed",
      style: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
    },
  };

  const current = variants[status] || variants.pending;
  const Icon = current.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border",
        current.style,
        className
      )}
    >
      <Icon className={cn("w-3.5 h-3.5", status === "processing" && "animate-spin")} />
      {current.label}
    </span>
  );
}
