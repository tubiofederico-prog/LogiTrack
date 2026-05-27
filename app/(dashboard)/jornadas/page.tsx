"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { jornadas } from "@/lib/mock-data";
import { formatDate, formatDuration, formatKilometers } from "@/lib/utils";
import Link from "next/link";

export default function JornadasPage() {
  const [filtroEstado, setFiltroEstado] = useState<string>("");
  const [filtroTexto, setFiltroTexto] = useState("");

  const jornadadasFiltradas = jornadas.filter((j) => {
    const matchEstado = !filtroEstado || j.estado === filtroEstado;
    const matchTexto =
      !filtroTexto ||
      j.repartidorNombre.toLowerCase().includes(filtroTexto.toLowerCase()) ||
      j.ciudad.toLowerCase().includes(filtroTexto.toLowerCase());
    return matchEstado && matchTexto;
  });

  return (
    <div>
      <PageHeader
        title="Jornadas Laborales"
        description="Gestión y seguimiento de jornadas de trabajo"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Jornadas" }]}
        actions={
          <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
            Exportar
          </button>
        }
      />

      <div className="p-6 space-y-6">
        {/* Filtros */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm space-y-4">
          <h3 className="font-semibold text-text-primary">Filtros</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-text-secondary mb-2">
                Buscar
              </label>
              <input
                type="text"
                placeholder="Nombre, ciudad..."
                value={filtroTexto}
                onChange={(e) => setFiltroTexto(e.target.value)}
                className="w-full px-4 py-2 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-text-secondary mb-2">
                Estado
              </label>
              <select
                value={filtroEstado}
                onChange={(e) => setFiltroEstado(e.target.value)}
                className="w-full px-4 py-2 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50"
              >
                <option value="">Todos</option>
                <option value="en_curso">En Curso</option>
                <option value="finalizada">Finalizada</option>
                <option value="incompleta">Incompleta</option>
                <option value="con_incidencia">Con Incidencia</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-text-secondary mb-2">
                Resultados
              </label>
              <div className="px-4 py-2 bg-bg-primary rounded-lg text-sm font-semibold text-text-primary">
                {jornadadasFiltradas.length} de {jornadas.length}
              </div>
            </div>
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
                    Cliente
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Duración
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    KM
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-text-secondary uppercase">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color">
                {jornadadasFiltradas.map((j) => (
                  <tr key={j.id} className="hover:bg-bg-primary transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">
                      {j.repartidorNombre}
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{j.ciudad}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{j.cliente}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">
                      {formatDuration(j.duracionMinutos * 60)}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">
                      {formatKilometers(j.kmRecorridos)}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <StatusBadge status={j.estado} size="sm" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Link
                        href={`/jornadas/${j.id}`}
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
