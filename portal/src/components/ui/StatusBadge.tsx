import { cn } from "@/lib/utils/cn";

type BadgeVariant =
  | "active"
  | "disabled"
  | "pending"
  | "success"
  | "warning"
  | "error"
  | "neutral";

const styles: Record<BadgeVariant, { wrap: string; dot: string }> = {
  active: {
    wrap: "bg-green-50 text-green-700",
    dot: "bg-green-500",
  },
  success: {
    wrap: "bg-green-50 text-green-700",
    dot: "bg-green-500",
  },
  pending: {
    wrap: "bg-amber-50 text-amber-700",
    dot: "bg-amber-400",
  },
  warning: {
    wrap: "bg-yellow-100 text-yellow-800",
    dot: "bg-yellow-400",
  },
  disabled: {
    wrap: "bg-red-50 text-red-700",
    dot: "bg-red-500",
  },
  error: {
    wrap: "bg-red-50 text-red-700",
    dot: "bg-red-500",
  },
  neutral: {
    wrap: "bg-gray-100 text-gray-700",
    dot: "bg-gray-400",
  },
};

export function StatusBadge({
  children,
  variant = "neutral",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  const s = styles[variant];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
        s.wrap,
        className,
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", s.dot)} aria-hidden />
      {children}
    </span>
  );
}
