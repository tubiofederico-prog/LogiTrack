"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { alertas } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import Link from "next/link";

export default function AlertasPage() {
  const alertasAbiertas = alertas.filter((a) => a.estado === "abierta");
  const alertasEnRevision = alertas.filter((a) => a.estado === "en_revision");
  const alertasResueltas = alertas.filter((a) => a.estado === "resuelta");

  return (
    <div>
      <PageHeader
        title="Alertas e Incidencias"
        description="Monitoreo y gestión de incidencias operativas"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Alertas" }]}
      />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">TOTAL ALERTAS</p>
            <p className="text-3xl font-bold text-text-primary">{alertas.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm border-red-300">
            <p className="text-sm text-text-secondary font-semibold mb-2">ABIERTAS</p>
            <p className="text-3xl font-bold text-red-700">{alertasAbiertas.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm border-amber-300">
            <p className="text-sm text-text-secondary font-semibold mb-2">EN REVISIÓN</p>
            <p className="text-3xl font-bold text-amber-700">{alertasEnRevision.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm border-green-300">
            <p className="text-sm text-text-secondary font-semibold mb-2">RESUELTAS</p>
            <p className="text-3xl font-bold text-green-700">{alertasResueltas.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-border-color overflow-hidden shadow-sm">
          <div className="border-b border-border-color flex">
            <button className="flex-1 px-6 py-3 font-semibold text-text-primary border-b-2 border-accent-primary bg-bg-primary">
              Abiertas ({alertasAbiertas.length})
            </button>
            <button className="flex-1 px-6 py-3 font-semibold text-text-secondary hover:text-text-primary border-b-2 border-transparent">
              En Revisión ({alertasEnRevision.length})
            </button>
            <button className="flex-1 px-6 py-3 font-semibold text-text-secondary hover:text-text-primary border-b-2 border-transparent">
              Resueltas ({alertasResueltas.length})
            </button>
          </div>

          <div className="p-6 space-y-3">
            {alertasAbiertas.map((a) => (
              <Link
                key={a.id}
                href={`/alertas/${a.id}`}
                className="block p-4 bg-bg-primary rounded-lg border border-red-200 hover:border-accent-primary hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-text-primary">{a.titulo}</h4>
                      <StatusBadge status={a.prioridad} size="sm" />
                    </div>
                    <p className="text-sm text-text-secondary">{a.descripcion}</p>
                    <p className="text-xs text-text-secondary mt-2">
                      {a.repartidorNombre} • {a.ciudad} • {formatDateTime(a.fechaCreacion)}
                    </p>
                  </div>
                  <StatusBadge status={a.estado} size="sm" />
                </div>
              </Link>
            ))}

            {alertasAbiertas.length === 0 && (
              <p className="py-8 text-center text-text-secondary">No hay alertas abiertas</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
