"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { Bell, Lock, Zap } from "lucide-react";

export default function ConfiguracionPage() {
  return (
    <div>
      <PageHeader
        title="Configuración"
        description="Gestión de parámetros del sistema"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Configuración" }]}
      />

      <div className="p-6 space-y-6">
        {/* Tabs */}
        <div className="space-y-6">
          {/* Tracking */}
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-accent-primary" />
              <h3 className="text-lg font-bold text-text-primary">Configuración de Tracking</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Frecuencia de actualización GPS
                </label>
                <select className="w-full px-4 py-2 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50">
                  <option>Cada 30 segundos (recomendado)</option>
                  <option>Cada 1 minuto</option>
                  <option>Cada 5 minutos</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Precisión GPS mínima
                </label>
                <input type="number" defaultValue="20" className="w-full px-4 py-2 border border-border-color rounded-lg" />
              </div>
              <div className="flex items-center gap-2 p-3 bg-bg-primary rounded-lg">
                <input type="checkbox" defaultChecked id="auto-sync" className="rounded" />
                <label htmlFor="auto-sync" className="text-sm font-semibold text-text-secondary">
                  Sincronización automática
                </label>
              </div>
            </div>
          </div>

          {/* Notificaciones */}
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-6 h-6 text-accent-primary" />
              <h3 className="text-lg font-bold text-text-primary">Notificaciones</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-bg-primary rounded-lg">
                <span className="text-sm font-semibold text-text-secondary">Alertas críticas</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              <div className="flex items-center justify-between p-3 bg-bg-primary rounded-lg">
                <span className="text-sm font-semibold text-text-secondary">Resúmenes diarios</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
              <div className="flex items-center justify-between p-3 bg-bg-primary rounded-lg">
                <span className="text-sm font-semibold text-text-secondary">Advertencias de batería</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
            </div>
          </div>

          {/* Seguridad */}
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-accent-primary" />
              <h3 className="text-lg font-bold text-text-primary">Seguridad</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Tiempo de inactividad (minutos)
                </label>
                <input type="number" defaultValue="30" className="w-full px-4 py-2 border border-border-color rounded-lg" />
              </div>
              <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
                Cambiar Contraseña
              </button>
            </div>
          </div>

          {/* Datos */}
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Exportación de Datos</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors font-semibold">
                Exportar Base de Datos
              </button>
              <button className="w-full px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors font-semibold">
                Limpiar Caché
              </button>
            </div>
          </div>
        </div>

        {/* Guardar */}
        <div className="flex gap-3">
          <button className="px-6 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors font-semibold">
            Guardar Cambios
          </button>
          <button className="px-6 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors font-semibold">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
