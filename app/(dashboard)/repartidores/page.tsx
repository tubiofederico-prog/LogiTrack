"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { repartidores } from "@/lib/mock-data";
import Link from "next/link";

export default function RepartidoresPage() {
  return (
    <div>
      <PageHeader
        title="Repartidores"
        description="Gestión de personal de distribución"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Repartidores" }]}
      />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">TOTAL REPARTIDORES</p>
            <p className="text-3xl font-bold text-text-primary">{repartidores.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">ACTIVOS</p>
            <p className="text-3xl font-bold text-emerald-700">
              {repartidores.filter((r) => r.estado === "activo").length}
            </p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">SIN CONEXIÓN</p>
            <p className="text-3xl font-bold text-red-700">
              {repartidores.filter((r) => r.estado === "sin_conexion").length}
            </p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">EN PAUSA</p>
            <p className="text-3xl font-bold text-amber-700">
              {repartidores.filter((r) => r.estado === "pausado").length}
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
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Ciudad
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Cliente
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Vehículo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    KM Hoy
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-text-secondary uppercase">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color">
                {repartidores.map((r) => (
                  <tr key={r.id} className="hover:bg-bg-primary transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">
                      {r.nombre} {r.apellido}
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{r.ciudad}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{r.clienteAsignado}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary capitalize">{r.tipoVehiculo}</td>
                    <td className="px-6 py-4 text-sm">
                      <StatusBadge status={r.estado} size="sm" dot={true} />
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">{r.kmRecorridosHoy}</td>
                    <td className="px-6 py-4 text-center">
                      <Link
                        href={`/repartidores/${r.id}`}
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
