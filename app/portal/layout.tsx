"use client";

import { TopBar } from "@/components/layout/TopBar";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg-primary">
      <TopBar />
      <main className="min-h-[calc(100vh-73px)] p-6">{children}</main>
    </div>
  );
}
