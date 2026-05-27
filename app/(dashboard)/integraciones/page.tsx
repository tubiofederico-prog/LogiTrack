"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { integraciones } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import { Zap, CheckCircle, AlertTriangle, RefreshCw } from "lucide-react";

export default function IntegracionesPage() {
  return (
    <div>
      <PageHeader
        title="Integraciones"
        description="Gestión de integraciones con sistemas externos"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Integraciones" }]}
      />

      <div className="p-6 space-y-6">
        {/* Grid de integraciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {integraciones.map((i) => (
            <div key={i.id} className="bg-white rounded-lg border border-border-color p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-text-primary">{i.nombre}</h3>
                  <p className="text-xs text-text-secondary mt-1 capitalize">{i.tipo}</p>
                </div>
                <StatusBadge status={i.estado as any} size="sm" />
              </div>

              <div className="space-y-3 mb-4 pt-4 border-t border-border-color">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Última Sincronización:</span>
                  <span className="font-semibold text-text-primary">{formatDateTime(i.ultimaSincronizacion)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Registros Enviados:</span>
                  <span className="font-semibold text-text-primary">{i.registrosEnviados}</span>
                </div>
                {i.erroresRecientes.length > 0 && (
                  <div className="flex items-start gap-2 text-sm p-2 bg-red-50 rounded border border-red-200">
                    <AlertTriangle className="w-4 h-4 text-red-700 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-red-700">Errores recientes</p>
                      {i.erroresRecientes.slice(0, 1).map((e) => (
                        <p key={e.id} className="text-xs text-red-600">{e.mensaje}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-accent-primary text-white rounded text-sm font-semibold hover:bg-accent-secondary transition-colors flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Sincronizar
                </button>
                <button className="flex-1 px-3 py-2 bg-white border border-border-color text-text-primary rounded text-sm font-semibold hover:bg-bg-primary transition-colors">
                  Configurar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Logs recientes */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary mb-4">Logs de Sincronización (Últimos 10)</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {integraciones.flatMap((i) =>
              i.logs.map((log) => (
                <div key={log.id} className="p-3 bg-bg-primary rounded-lg border border-border-color flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-text-primary">{i.nombre}</span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${
                        log.estado === "exitoso"
                          ? "bg-green-100 text-green-700"
                          : log.estado === "advertencia"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}>
                        {log.estado}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary">{log.accion}</p>
                    <p className="text-xs text-text-secondary mt-1">{formatDateTime(log.timestamp)}</p>
                  </div>
                  <div className="text-right text-xs text-text-secondary">
                    <p>{log.registros} registros</p>
                    <p>{log.duracion}ms</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
