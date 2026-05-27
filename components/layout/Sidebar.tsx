"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MapPin,
  Clock,
  Route,
  Users,
  Building2,
  BarChart3,
  Zap,
  AlertTriangle,
  Globe,
  Settings,
  UserCheck,
  Building,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    label: "OPERACIONES",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
      { icon: MapPin, label: "Monitoreo RT", href: "/monitoreo" },
      { icon: Clock, label: "Jornadas", href: "/jornadas" },
      { icon: Route, label: "Recorridos", href: "/recorridos" },
    ],
  },
  {
    label: "GESTIÓN",
    items: [
      { icon: Users, label: "Repartidores", href: "/repartidores" },
      { icon: Building2, label: "Clientes", href: "/clientes" },
      { icon: Globe, label: "Ciudades", href: "/ciudades" },
    ],
  },
  {
    label: "ANÁLISIS",
    items: [
      { icon: BarChart3, label: "Reportes", href: "/reportes" },
      { icon: AlertTriangle, label: "Alertas", href: "/alertas" },
    ],
  },
  {
    label: "ADMINISTRACIÓN",
    items: [
      { icon: Zap, label: "Integraciones", href: "/integraciones" },
      { icon: UserCheck, label: "Usuarios", href: "/usuarios" },
      { icon: Settings, label: "Configuración", href: "/configuracion" },
      { icon: Building, label: "Empresa", href: "/empresa" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-sidebar text-white h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-lg flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg">LogiTrack</span>
        </div>
        <p className="text-xs text-white/60 mt-1">Control Operativo B2B</p>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6 space-y-8">
        {menuItems.map((section) => (
          <div key={section.label}>
            <p className="px-3 py-2 text-xs font-semibold text-white/50 uppercase tracking-wider">
              {section.label}
            </p>
            <div className="space-y-2">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
                      isActive
                        ? "bg-white/10 text-white shadow-lg"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{item.label}</span>
                    {isActive && (
                      <div className="ml-auto w-2 h-2 bg-accent-primary rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <button className="w-full flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all">
          <LogOut className="w-4 h-4" />
          <span>Salir</span>
        </button>
        <p className="text-xs text-white/50 px-3 py-2">
          © 2024 LogiTrack. Todos los derechos reservados.
        </p>
      </div>
    </aside>
  );
}
