"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { jornadas } from "@/lib/mock-data";
import { formatDateTime, formatDuration, formatKilometers } from "@/lib/utils";
import { Clock, MapPin, Gauge, AlertTriangle, CheckCircle } from "lucide-react";

export default async function JornadaDetalle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const jornada = jornadas.find((j) => j.id === id) || jornadas[0];

  return (
    <div>
      <PageHeader
        title={`Jornada #${jornada.id}`}
        description={`${jornada.repartidorNombre} - ${jornada.ciudad}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Jornadas", href: "/jornadas" },
          { label: jornada.id },
        ]}
      />

      <div className="p-6 space-y-6">
        {/* Overview */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-700" />
            </div>
            <div>
              <p className="text-xs text-text-secondary font-semibold">DURACIÓN</p>
              <p className="text-lg font-bold text-text-primary">
                {formatDuration(jornada.duracionMinutos * 60)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Gauge className="w-6 h-6 text-purple-700" />
            </div>
            <div>
              <p className="text-xs text-text-secondary font-semibold">KM RECORRIDOS</p>
              <p className="text-lg font-bold text-text-primary">{formatKilometers(jornada.kmRecorridos)}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-700" />
            </div>
            <div>
              <p className="text-xs text-text-secondary font-semibold">KM VALIDADOS</p>
              <p className="text-lg font-bold text-text-primary">{formatKilometers(jornada.kmValidados)}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-700" />
            </div>
            <div>
              <p className="text-xs text-text-secondary font-semibold">ESTADO</p>
              <StatusBadge status={jornada.estado} size="md" />
            </div>
          </div>
        </div>

        {/* Detalles técnicos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Información General</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Repartidor:</span>
                <span className="font-semibold text-text-primary">{jornada.repartidorNombre}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Cliente:</span>
                <span className="font-semibold text-text-primary">{jornada.cliente}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Inicio:</span>
                <span className="font-semibold text-text-primary">{formatDateTime(jornada.horaInicio)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Fin:</span>
                <span className="font-semibold text-text-primary">{formatDateTime(jornada.horaFin)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Ciudad:</span>
                <span className="font-semibold text-text-primary">{jornada.ciudad}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Métricas</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Tiempo en movimiento:</span>
                <span className="font-semibold text-text-primary">
                  {formatDuration(jornada.tiempoEnMovimiento)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Tiempo detenido:</span>
                <span className="font-semibold text-text-primary">{formatDuration(jornada.tiempoDetenido)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Velocidad promedio:</span>
                <span className="font-semibold text-text-primary">{jornada.velocidadPromedio.toFixed(1)} km/h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Calidad GPS:</span>
                <span className="font-semibold text-text-primary capitalize">{jornada.calidadGPS}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Diferencia km:</span>
                <span className="font-semibold text-text-primary">
                  {Math.abs(jornada.kmRecorridos - jornada.kmValidados).toFixed(2)} km
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Pausas */}
        {jornada.pausas.length > 0 && (
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Pausas Detectadas</h3>
            <div className="space-y-2">
              {jornada.pausas.map((p) => (
                <div key={p.id} className="p-3 bg-bg-primary rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-text-primary text-sm">
                      {formatDateTime(p.inicio)} - {formatDateTime(p.fin)}
                    </p>
                    <p className="text-xs text-text-secondary capitalize">{p.razon || "Pausa"}</p>
                  </div>
                  <span className="text-sm font-bold text-text-primary">{p.duracion.toFixed(0)}m</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Eventos */}
        {jornada.eventos.length > 0 && (
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Timeline de Eventos</h3>
            <div className="space-y-2">
              {jornada.eventos.slice(0, 10).map((e) => (
                <div key={e.id} className="p-3 bg-bg-primary rounded-lg flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-text-primary text-sm capitalize">{e.tipo}</p>
                    <p className="text-xs text-text-secondary">{e.descripcion}</p>
                  </div>
                  <span className="text-xs text-text-secondary whitespace-nowrap">{formatDateTime(e.timestamp)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Acciones */}
        <div className="flex gap-3">
          <button className="px-6 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors font-semibold">
            Descargar Reporte PDF
          </button>
          <button className="px-6 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors font-semibold">
            Exportar CSV
          </button>
          <button className="px-6 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors font-semibold">
            Ver Recorrido
          </button>
        </div>
      </div>
    </div>
  );
}
