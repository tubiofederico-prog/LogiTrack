"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Zap, Navigation } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { repartidores, ciudades } from "@/lib/mock-data";
import { formatTime } from "@/lib/utils";

export default function MonitoreoPage() {
  const [selectedRepartidor, setSelectedRepartidor] = useState(repartidores[0]);

  return (
    <div>
      <PageHeader
        title="Monitoreo en Tiempo Real"
        description="Seguimiento de repartidores activos y estado operativo"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Monitoreo" }]}
      />

      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[calc(100vh-200px)]">
        {/* Mapa mockeado */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-border-color p-6 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-text-primary mb-4">Ubicaciones en Tiempo Real</h3>
          <div className="flex-1 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg relative overflow-hidden flex items-center justify-center">
            {/* Mock Map SVG */}
            <svg viewBox="0 0 400 300" className="w-full h-full">
              {/* Contorno básico de México */}
              <path
                d="M50 100 L100 80 L120 90 L130 120 L110 140 L80 130 Z"
                fill="none"
                stroke="#64748B"
                strokeWidth="1"
              />

              {/* Puntos de ciudades */}
              {ciudades.slice(0, 10).map((c, idx) => (
                <g key={c.id}>
                  <circle
                    cx={50 + (idx % 5) * 70}
                    cy={80 + Math.floor(idx / 5) * 80}
                    r="3"
                    fill="#6366F1"
                  />
                  <text
                    x={50 + (idx % 5) * 70}
                    y={50 + Math.floor(idx / 5) * 80}
                    fontSize="10"
                    fill="#E2E8F0"
                    textAnchor="middle"
                  >
                    {c.nombre.split(" ")[0]}
                  </text>
                </g>
              ))}

              {/* Animación de puntos activos */}
              {repartidores.filter((r) => r.estado === "activo").slice(0, 8).map((r, idx) => (
                <g key={r.id}>
                  <circle
                    cx={80 + Math.random() * 200}
                    cy={80 + Math.random() * 150}
                    r="4"
                    fill="#10B981"
                    opacity="0.8"
                  />
                  <circle
                    cx={80 + Math.random() * 200}
                    cy={80 + Math.random() * 150}
                    r="4"
                    fill="#10B981"
                    opacity="0.3"
                  >
                    <animate
                      attributeName="r"
                      from="4"
                      to="12"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      from="0.8"
                      to="0"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </g>
              ))}
            </svg>

            <div className="absolute bottom-4 left-4 text-white text-xs space-y-1">
              <p>🟢 Activo • 🔴 Sin conexión • 🟡 Pausado</p>
            </div>
          </div>
        </div>

        {/* Lista de repartidores */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm flex flex-col h-[600px]">
          <h3 className="text-lg font-bold text-text-primary mb-4">Repartidores ({repartidores.length})</h3>

          <div className="space-y-2 flex-1 overflow-y-auto">
            {repartidores.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRepartidor(r)}
                className={`w-full p-3 rounded-lg border transition-all text-left ${
                  selectedRepartidor.id === r.id
                    ? "bg-accent-primary/10 border-accent-primary"
                    : "border-border-color hover:bg-bg-primary"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="font-semibold text-text-primary text-sm">
                    {r.nombre} {r.apellido}
                  </p>
                  <StatusBadge status={r.estado} size="sm" dot={true} />
                </div>
                <div className="text-xs text-text-secondary space-y-1">
                  <p>{r.ciudad}</p>
                  <p className="font-semibold text-text-primary">{r.kmRecorridosHoy} km</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Detalle del repartidor seleccionado */}
      <div className="p-6 pt-0">
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary mb-6">
            Detalle: {selectedRepartidor.nombre} {selectedRepartidor.apellido}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-text-secondary uppercase">Ciudad</p>
              <p className="text-lg font-bold text-text-primary">{selectedRepartidor.ciudad}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-text-secondary uppercase">Cliente</p>
              <p className="text-lg font-bold text-text-primary">{selectedRepartidor.clienteAsignado}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-text-secondary uppercase">KM Hoy</p>
              <p className="text-lg font-bold text-text-primary">{selectedRepartidor.kmRecorridosHoy}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-text-secondary uppercase">Estado</p>
              <StatusBadge status={selectedRepartidor.estado} size="md" dot={true} />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-bg-primary rounded-lg">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-accent-primary" />
              <div>
                <p className="text-xs text-text-secondary">Última ubicación</p>
                <p className="font-semibold text-text-primary">19.43, -99.13</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs text-text-secondary">Batería</p>
                <p className="font-semibold text-text-primary">78%</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-xs text-text-secondary">Conectado</p>
                <p className="font-semibold text-text-primary">{formatTime(selectedRepartidor.ultimaConexion)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Navigation className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-xs text-text-secondary">Velocidad</p>
                <p className="font-semibold text-text-primary">45 km/h</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
              Ver Recorrido
            </button>
            <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
              Ver Jornada
            </button>
            <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
              Generar Reporte
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
