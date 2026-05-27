"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { recorridos } from "@/lib/mock-data";
import { formatKilometers } from "@/lib/utils";
import Link from "next/link";

export default function RecorridosPage() {
  return (
    <div>
      <PageHeader
        title="Recorridos y Kilometraje"
        description="Análisis de rutas y distancias recorridas"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Recorridos" }]}
      />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">TOTAL KM VALIDADOS</p>
            <p className="text-3xl font-bold text-text-primary">
              {formatKilometers(recorridos.reduce((sum, r) => sum + r.distanciaValidada, 0))}
            </p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">DIFERENCIA PROMEDIO</p>
            <p className="text-3xl font-bold text-text-primary">
              {(recorridos.reduce((sum, r) => sum + Math.abs(r.diferencia), 0) / recorridos.length).toFixed(2)} km
            </p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">CALIDAD GPS PROMEDIO</p>
            <p className="text-3xl font-bold text-text-primary">
              {(recorridos.reduce((sum, r) => sum + r.calidadGPS, 0) / recorridos.length).toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Tabla */}
        <div className="bg-white rounded-lg border border-border-color overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-bg-primary border-b border-border-color">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Repartidor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Ciudad
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Distancia Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Validados
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    GPS %
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Vel. Prom.
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-text-secondary uppercase">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color">
                {recorridos.map((r) => (
                  <tr key={r.id} className="hover:bg-bg-primary transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">{r.repartidor}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{r.ciudad}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">
                      {formatKilometers(r.distanciaTotal)}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">
                      {formatKilometers(r.distanciaValidada)}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">{r.calidadGPS}%</td>
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">{r.velocidadPromedio} km/h</td>
                    <td className="px-6 py-4 text-center">
                      <Link
                        href={`/recorridos/${r.id}`}
                        className="text-accent-primary hover:text-accent-secondary text-sm font-semibold"
                      >
                        Ver
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
