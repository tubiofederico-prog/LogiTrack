"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const empresaData = {
  nombre: "LogiTrack",
  razonSocial: "LogiTrack México, S.A. de C.V.",
  rfc: "LOG000101001",
  ciudadesOperativas: 27,
  volumenActual: 500,
  proyeccionCrecimiento: 25,
  repartidoresTotales: 450,
  clientesTotales: 10,
  kmPromedioMensual: 45000,
};

const crecimientoData = [
  { mes: "Ene", repartidores: 350, jornadas: 3500, km: 35000 },
  { mes: "Feb", repartidores: 380, jornadas: 4100, km: 38000 },
  { mes: "Mar", repartidores: 420, jornadas: 4500, km: 42000 },
  { mes: "Abr", repartidores: 450, jornadas: 5000, km: 45000 },
];

export default function EmpresaPage() {
  return (
    <div>
      <PageHeader
        title="Perfil de Empresa"
        description="Información institucional y métricas globales"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Empresa" }]}
      />

      <div className="p-6 space-y-6">
        {/* Información general */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Información General</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-1">Razón Social</p>
                <p className="font-semibold text-text-primary">{empresaData.razonSocial}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-1">RFC</p>
                <p className="font-semibold text-text-primary">{empresaData.rfc}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-1">Ciudades Operativas</p>
                <p className="font-semibold text-text-primary">{empresaData.ciudadesOperativas}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Métricas Operativas</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Repartidores</p>
                <p className="text-2xl font-bold text-text-primary">{empresaData.repartidoresTotales}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Clientes</p>
                <p className="text-2xl font-bold text-text-primary">{empresaData.clientesTotales}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Volumen Diario</p>
                <p className="text-2xl font-bold text-text-primary">{empresaData.volumenActual}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Crecimiento</p>
                <p className="text-2xl font-bold text-green-700">+{empresaData.proyeccionCrecimiento}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Gráfico de crecimiento */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary mb-4">Tendencia de Crecimiento</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={crecimientoData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="mes" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Tooltip contentStyle={{ backgroundColor: "#FAFAFA", border: "1px solid #E2E8F0" }} />
              <Legend />
              <Bar dataKey="repartidores" fill="#6366F1" radius={[8, 8, 0, 0]} />
              <Bar dataKey="jornadas" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Acciones */}
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
            Editar Información
          </button>
          <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
            Descargar Reporte Anual
          </button>
          <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
            Ver Estadísticas
          </button>
        </div>
      </div>
    </div>
  );
}
