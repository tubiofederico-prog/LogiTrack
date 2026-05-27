"use client";

import { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  actions?: ReactNode;
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
}: PageHeaderProps) {
  return (
    <div className="border-b border-border-color bg-white">
      <div className="px-6 py-6">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="flex items-center gap-2 mb-4 text-sm">
            {breadcrumbs.map((crumb, idx) => (
              <div key={idx} className="flex items-center gap-2">
                {idx > 0 && <ChevronRight className="w-4 h-4 text-text-secondary" />}
                <a
                  href={crumb.href || "#"}
                  className={`transition-colors ${
                    crumb.href
                      ? "text-accent-primary hover:text-accent-secondary"
                      : "text-text-primary font-semibold"
                  }`}
                >
                  {crumb.label}
                </a>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-text-primary mb-2">{title}</h1>
            {description && (
              <p className="text-text-secondary text-sm">{description}</p>
            )}
          </div>

          {actions && <div className="flex items-center gap-3 flex-shrink-0">{actions}</div>}
        </div>
      </div>
    </div>
  );
}
