"use client";

import { Search, Bell, Settings, User, ChevronDown } from "lucide-react";
import { useState } from "react";

export function TopBar() {
  const [selectedCity, setSelectedCity] = useState("cdmx");
  const [showUserMenu, setShowUserMenu] = useState(false);

  const ciudades = [
    { id: "cdmx", nombre: "Ciudad de México" },
    { id: "gdl", nombre: "Guadalajara" },
    { id: "mty", nombre: "Monterrey" },
    { id: "puebla", nombre: "Puebla" },
    { id: "todos", nombre: "Todas las ciudades" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border-color">
      <div className="px-6 py-3 flex items-center justify-between">
        {/* Left - Searcher */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Buscar repartidores, jornadas, ciudades..."
              className="w-full pl-10 pr-4 py-2 bg-bg-primary border border-border-color rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/50"
            />
          </div>
        </div>

        {/* Center - City Filter */}
        <div className="flex items-center gap-4 mx-8">
          <span className="text-sm font-semibold text-text-secondary">Ciudad:</span>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="px-3 py-2 bg-white border border-border-color rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/50"
          >
            {ciudades.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </div>

        {/* Right - Notifications, Settings, Profile */}
        <div className="flex items-center gap-4">
          {/* Quick Filters */}
          <div className="flex items-center gap-2 px-3 py-2 bg-bg-primary rounded-lg border border-border-color">
            <span className="text-xs text-text-secondary font-semibold">Filtros:</span>
            <button className="px-2 py-1 text-xs bg-white border border-border-color rounded hover:bg-bg-primary transition-colors">
              Activos
            </button>
            <button className="px-2 py-1 text-xs bg-white border border-border-color rounded hover:bg-bg-primary transition-colors">
              Hoy
            </button>
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-bg-primary rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-text-secondary" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Settings */}
          <button className="p-2 hover:bg-bg-primary rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-text-secondary" />
          </button>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 px-3 py-2 hover:bg-bg-primary rounded-lg transition-colors border border-border-color"
            >
              <div className="w-6 h-6 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-full flex items-center justify-center">
                <User className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-semibold hidden sm:inline">Admin</span>
              <ChevronDown className="w-4 h-4 text-text-secondary" />
            </button>

            {showUserMenu && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-border-color rounded-lg shadow-lg overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-border-color">
                  <p className="text-sm font-semibold">Admin Principal</p>
                  <p className="text-xs text-text-secondary">admin@logitrack.mx</p>
                </div>
                <button className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-bg-primary transition-colors">
                  Mi Perfil
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-bg-primary transition-colors">
                  Preferencias
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-border-color">
                  Cerrar Sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
