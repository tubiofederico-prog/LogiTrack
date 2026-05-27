"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { reportes } from "@/lib/mock-data";
import { formatDate, formatDateTime } from "@/lib/utils";
import { Download, FileText, Eye } from "lucide-react";
import { useState } from "react";

export default function ReportesPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div>
      <PageHeader
        title="Reportes"
        description="Generación y gestión de reportes operativos"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Reportes" }]}
        actions={
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold"
          >
            Crear Reporte
          </button>
        }
      />

      <div className="p-6 space-y-6">
        {/* Reportes guardados */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary mb-4">Reportes Generados</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {reportes.map((r) => (
              <div key={r.id} className="p-4 bg-bg-primary rounded-lg border border-border-color hover:border-accent-primary transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-accent-primary flex-shrink-0" />
                      <h4 className="font-semibold text-text-primary truncate">{r.nombre}</h4>
                      <span className={`text-xs font-semibold rounded px-2 py-1 ${
                        r.estado === "disponible" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {r.estado}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary mb-2">{formatDate(r.fechaGeneracion)}</p>
                    <div className="flex flex-wrap gap-1">
                      {r.formatos.map((f) => (
                        <span key={f} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {f.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 flex-shrink-0">
                    {r.estado === "disponible" && (
                      <>
                        <button className="p-2 hover:bg-white rounded transition-colors" title="Ver">
                          <Eye className="w-4 h-4 text-blue-600" />
                        </button>
                        <button className="p-2 hover:bg-white rounded transition-colors" title="Descargar">
                          <Download className="w-4 h-4 text-green-600" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Crear Reporte */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-text-primary mb-4">Crear Nuevo Reporte</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Tipo de Reporte
                </label>
                <select className="w-full px-4 py-2 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50">
                  <option>Cliente</option>
                  <option>Ciudad</option>
                  <option>Repartidor</option>
                  <option>Jornada</option>
                  <option>Kilometraje</option>
                  <option>Incidencias</option>
                  <option>Productividad</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Periodo
                </label>
                <div className="flex gap-2">
                  <input type="date" className="flex-1 px-4 py-2 border border-border-color rounded-lg" />
                  <input type="date" className="flex-1 px-4 py-2 border border-border-color rounded-lg" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">
                  Formatos
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">PDF</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">CSV</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Excel</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors font-semibold"
                >
                  Cancelar
                </button>
                <button className="flex-1 px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors font-semibold">
                  Generar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
