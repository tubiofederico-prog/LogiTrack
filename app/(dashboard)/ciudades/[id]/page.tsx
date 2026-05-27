"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { ciudades } from "@/lib/mock-data";

export default async function CiudadDetalle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ciudad = ciudades.find((c) => c.id === id) || ciudades[0];

  return (
    <div>
      <PageHeader
        title={ciudad.nombre}
        description={`Estado: ${ciudad.estado}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Ciudades", href: "/ciudades" },
          { label: ciudad.nombre },
        ]}
      />

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">REPARTIDORES ACTIVOS</p>
            <p className="text-3xl font-bold text-text-primary">{ciudad.repartidoresActivos}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">JORNADAS HOY</p>
            <p className="text-3xl font-bold text-text-primary">{ciudad.jornadasHoy}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">KM RECORRIDOS</p>
            <p className="text-3xl font-bold text-text-primary">{ciudad.kmRecorridos}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">ÚLTIMA ACTUALIZACIÓN</p>
            <p className="text-lg font-bold text-text-primary">{ciudad.ultimaActualizacion.getHours()}:{String(ciudad.ultimaActualizacion.getMinutes()).padStart(2, "0")}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary mb-4">Coordenadas Geográficas</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-text-secondary font-semibold mb-2">Latitud</p>
              <p className="text-lg font-mono font-bold text-text-primary">{ciudad.latitud.toFixed(6)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary font-semibold mb-2">Longitud</p>
              <p className="text-lg font-mono font-bold text-text-primary">{ciudad.longitud.toFixed(6)}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
            Ver Dashboard Operativo
          </button>
          <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
            Generar Reporte
          </button>
        </div>
      </div>
    </div>
  );
}
