"use client";

import { statusColors } from "@/lib/utils";

interface StatusBadgeProps {
  status: string | (keyof typeof statusColors);
  text?: string;
  size?: "sm" | "md" | "lg";
  dot?: boolean;
}

export function StatusBadge({ status, text, size = "md", dot = false }: StatusBadgeProps) {
  const colors = statusColors[status as keyof typeof statusColors] || statusColors.activo;

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full font-semibold border ${colors.bg} ${colors.text} ${colors.border} ${sizeClasses[size]}`}
    >
      {dot && <div className="w-2 h-2 bg-current rounded-full" />}
      {text || status.replace("_", " ").toUpperCase()}
    </span>
  );
}
