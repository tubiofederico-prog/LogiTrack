"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { recorridos } from "@/lib/mock-data";
import { formatKilometers } from "@/lib/utils";
import { MapPin, Navigation, Clock } from "lucide-react";

export default async function RecorridoDetalle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recorrido = recorridos.find((r) => r.id === id) || recorridos[0];

  return (
    <div>
      <PageHeader
        title={`Recorrido #${recorrido.id}`}
        description={`${recorrido.repartidor} - ${recorrido.ciudad}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Recorridos", href: "/recorridos" },
          { label: recorrido.id },
        ]}
      />

      <div className="p-6 space-y-6">
        {/* Mapa mockeado */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary mb-4">Mapa del Recorrido</h3>
          <div className="h-96 bg-slate-900 rounded-lg flex items-center justify-center relative">
            <svg viewBox="0 0 400 300" className="w-full h-full">
              {/* Ruta */}
              <polyline
                points={recorrido.ruta.map((p, i) => `${50 + (p.lat - 19) * 100},${150 - (p.lng + 99) * 100}`).join(" ")}
                fill="none"
                stroke="#6366F1"
                strokeWidth="2"
              />

              {/* Puntos */}
              {recorrido.ruta.map((p, i) => (
                <circle key={i} cx={50 + (p.lat - 19) * 100} cy={150 - (p.lng + 99) * 100} r="2" fill="#6366F1" />
              ))}

              {/* Inicio */}
              <circle
                cx={50 + (recorrido.puntoInicio.lat - 19) * 100}
                cy={150 - (recorrido.puntoInicio.lng + 99) * 100}
                r="6"
                fill="#10B981"
              />

              {/* Fin */}
              <circle
                cx={50 + (recorrido.puntoFin.lat - 19) * 100}
                cy={150 - (recorrido.puntoFin.lng + 99) * 100}
                r="6"
                fill="#EF4444"
              />
            </svg>
            <div className="absolute bottom-4 left-4 text-white text-xs space-y-1">
              <p>🟢 Inicio • 🔴 Fin • 🔵 Ruta</p>
            </div>
          </div>
        </div>

        {/* Detalles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-text-primary">Información General</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Repartidor:</span>
                <span className="font-semibold">{recorrido.repartidor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Distancia Total:</span>
                <span className="font-semibold">{formatKilometers(recorrido.distanciaTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Distancia Validada:</span>
                <span className="font-semibold text-green-700">{formatKilometers(recorrido.distanciaValidada)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Diferencia:</span>
                <span className="font-semibold text-red-700">{formatKilometers(recorrido.diferencia)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-text-primary">Métricas</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-blue-500" />
                  <span className="text-text-secondary">Velocidad Promedio:</span>
                </div>
                <span className="font-semibold">{recorrido.velocidadPromedio} km/h</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-green-500" />
                  <span className="text-text-secondary">Tiempo en Movimiento:</span>
                </div>
                <span className="font-semibold">{recorrido.tiempoEnMovimiento} min</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="text-text-secondary">Tiempo Detenido:</span>
                </div>
                <span className="font-semibold">{recorrido.tiempoDetenido} min</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-500" />
                  <span className="text-text-secondary">Calidad GPS:</span>
                </div>
                <span className="font-semibold">{recorrido.calidadGPS}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Paradas */}
        {recorrido.pausasIntermedias.length > 0 && (
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Paradas Intermedias</h3>
            <div className="space-y-2">
              {recorrido.pausasIntermedias.map((p) => (
                <div key={p.id} className="p-3 bg-bg-primary rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-text-primary text-sm capitalize">{p.tipo}</p>
                    <p className="text-xs text-text-secondary">Lat: {p.ubicacion.lat.toFixed(4)}, Lng: {p.ubicacion.lng.toFixed(4)}</p>
                  </div>
                  <span className="text-sm font-bold text-text-primary">{p.duracion}m</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Acciones */}
        <div className="flex gap-3">
          <button className="px-6 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors font-semibold">
            Descargar GPX
          </button>
          <button className="px-6 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors font-semibold">
            Exportar Datos
          </button>
        </div>
      </div>
    </div>
  );
}
