"use client";

import { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: { value: number; positive: boolean };
  description?: string;
  color?: "primary" | "secondary" | "success" | "warning" | "danger";
}

const colorClasses = {
  primary: "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200",
  secondary: "bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200",
  success: "bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200",
  warning: "bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200",
  danger: "bg-gradient-to-br from-red-50 to-red-100 border-red-200",
};

const iconColorClasses = {
  primary: "bg-blue-200 text-blue-700",
  secondary: "bg-purple-200 text-purple-700",
  success: "bg-emerald-200 text-emerald-700",
  warning: "bg-amber-200 text-amber-700",
  danger: "bg-red-200 text-red-700",
};

export function KPICard({
  title,
  value,
  icon,
  trend,
  description,
  color = "primary",
}: KPICardProps) {
  return (
    <div className={`p-6 rounded-lg border ${colorClasses[color]} shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconColorClasses[color]}`}>
          {icon}
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-sm font-semibold ${
              trend.positive ? "text-emerald-700" : "text-red-700"
            }`}
          >
            {trend.positive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>

      <p className="text-sm font-medium text-text-secondary mb-2">{title}</p>
      <p className="text-2xl font-bold text-text-primary mb-3">{value}</p>

      {description && <p className="text-xs text-text-secondary">{description}</p>}
    </div>
  );
}
