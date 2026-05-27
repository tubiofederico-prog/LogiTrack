"use client";

import { KPICard } from "@/components/dashboard/KPICard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { jornadas, clientes, repartidores } from "@/lib/mock-data";
import { Clock, Gauge, CheckCircle, BarChart3, Download } from "lucide-react";
import { formatKilometers } from "@/lib/utils";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const clienteActual = clientes[0]; // Amazon

const jornadasCliente = jornadas.filter((j) => j.cliente === clienteActual.nombre);
const repartidoresCliente = repartidores.filter((r) => r.clienteAsignado === clienteActual.nombre);

const dataGrafico = Array.from({ length: 7 }, (_, i) => ({
  dia: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sab", "Dom"][i],
  km: Math.floor(Math.random() * 3000) + 1000,
  jornadas: Math.floor(Math.random() * 100) + 20,
}));

export default function PortalClientePage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
        <div className="flex items-start justify-between gap-6 mb-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">{clienteActual.nombre}</h1>
            <p className="text-text-secondary">Portal de Seguimiento de Operaciones</p>
          </div>
          <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold flex items-center gap-2">
            <Download className="w-4 h-4" />
            Descargar Reporte
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Jornadas Este Mes"
          value={jornadasCliente.length}
          icon={<Clock className="w-6 h-6" />}
          color="primary"
        />
        <KPICard
          title="KM Recorridos"
          value={formatKilometers(jornadasCliente.reduce((sum, j) => sum + j.kmValidados, 0))}
          icon={<Gauge className="w-6 h-6" />}
          color="secondary"
        />
        <KPICard
          title="Jornadas Completadas"
          value={jornadasCliente.filter((j) => j.estado === "finalizada").length}
          icon={<CheckCircle className="w-6 h-6" />}
          color="success"
        />
        <KPICard
          title="Repartidores Activos"
          value={repartidoresCliente.filter((r) => r.estado === "activo").length}
          icon={<BarChart3 className="w-6 h-6" />}
          color="primary"
        />
      </div>

      {/* Gráfico */}
      <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
        <h3 className="text-lg font-bold text-text-primary mb-4">Actividad Semanal</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dataGrafico}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="dia" stroke="#64748B" />
            <YAxis stroke="#64748B" />
            <Tooltip contentStyle={{ backgroundColor: "#FAFAFA", border: "1px solid #E2E8F0" }} />
            <Legend />
            <Line type="monotone" dataKey="km" stroke="#6366F1" strokeWidth={2} dot={false} name="KM" />
            <Line type="monotone" dataKey="jornadas" stroke="#8B5CF6" strokeWidth={2} dot={false} name="Jornadas" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Últimas jornadas */}
      <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
        <h3 className="text-lg font-bold text-text-primary mb-4">Últimas Jornadas</h3>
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
                  KM Validados
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {jornadasCliente.slice(0, 10).map((j) => (
                <tr key={j.id} className="hover:bg-bg-primary transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-text-primary">{j.repartidorNombre}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{j.ciudad}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-text-primary">
                    {formatKilometers(j.kmValidados)}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <StatusBadge status={j.estado} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contacto */}
      <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
        <h3 className="text-lg font-bold text-text-primary mb-4">¿Preguntas?</h3>
        <p className="text-text-secondary mb-4">
          Contacta a nuestro equipo de soporte para más información sobre tu cuenta o necesidades operativas.
        </p>
        <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
          Contactar Soporte
        </button>
      </div>
    </div>
  );
}
