"use client";

import { useMemo } from "react";
import {
  Clock,
  Gauge,
  CheckCircle,
  Wifi,
  AlertTriangle,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { KPICard } from "@/components/dashboard/KPICard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  jornadas,
  repartidores,
  ciudades,
  alertas,
} from "@/lib/mock-data";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { formatKilometers, formatPercentage } from "@/lib/utils";

const COLORS = ["#6366F1", "#8B5CF6", "#10B981", "#F59E0B", "#EF4444"];

export default function DashboardPage() {
  // KPIs
  const kpis = useMemo(() => {
    const activas = jornadas.filter((j) => j.estado === "en_curso").length;
    const conectados = repartidores.filter((r) => r.estado === "activo").length;
    const kmTotal = jornadas.reduce((sum, j) => sum + j.kmRecorridos, 0);
    const finalizadas = jornadas.filter((j) => j.estado === "finalizada").length;
    const sinSeñal = repartidores.filter((r) => r.estado === "sin_conexion").length;
    const alertasAbiertas = alertas.filter((a) => a.estado === "abierta").length;
    const promKm = jornadas.length > 0 ? kmTotal / jornadas.length : 0;
    const cumplimiento = 94.5;

    return {
      activas,
      conectados,
      kmTotal,
      finalizadas,
      sinSeñal,
      alertasAbiertas,
      promKm,
      cumplimiento,
    };
  }, []);

  // Gráfico jornadas por hora
  const jornadasPorHora = useMemo(() => {
    const data = Array.from({ length: 24 }, (_, i) => ({
      hora: i + "h",
      jornadas: Math.floor(Math.random() * 50) + 10,
      completadas: Math.floor(Math.random() * 40) + 5,
    }));
    return data;
  }, []);

  // Gráfico km por ciudad (top 10)
  const kmPorCiudad = useMemo(() => {
    return ciudades.slice(0, 10).map((c) => ({
      ciudad: c.nombre.split(" ")[0],
      km: c.kmRecorridos,
    }));
  }, []);

  // Estados de repartidores
  const estadosRepartidores = useMemo(() => {
    return [
      { name: "Activos", value: repartidores.filter((r) => r.estado === "activo").length },
      { name: "Pausados", value: repartidores.filter((r) => r.estado === "pausado").length },
      { name: "Finalizados", value: repartidores.filter((r) => r.estado === "finalizado").length },
      { name: "Sin conexión", value: repartidores.filter((r) => r.estado === "sin_conexion").length },
    ];
  }, []);

  // Últimas jornadas
  const ultimasJornadas = useMemo(() => {
    return jornadas.slice(0, 8).sort((a, b) => b.horaInicio.getTime() - a.horaInicio.getTime());
  }, []);

  const handleExport = () => {
    alert("Exportando datos del dashboard...");
  };

  return (
    <div>
      <PageHeader
        title="Dashboard Ejecutivo"
        description="Visión en tiempo real de operaciones de última milla"
        breadcrumbs={[{ label: "Dashboard" }]}
        actions={
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold"
          >
            Exportar
          </button>
        }
      />

      <div className="p-6 space-y-8">
        {/* KPIs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Jornadas Activas"
            value={kpis.activas}
            icon={<Clock className="w-6 h-6" />}
            trend={{ value: 12, positive: true }}
            color="primary"
          />
          <KPICard
            title="Repartidores Conectados"
            value={kpis.conectados}
            icon={<Wifi className="w-6 h-6" />}
            trend={{ value: 5, positive: true }}
            color="success"
          />
          <KPICard
            title="Km Recorridos Hoy"
            value={formatKilometers(kpis.kmTotal)}
            icon={<Gauge className="w-6 h-6" />}
            trend={{ value: 18, positive: true }}
            color="secondary"
          />
          <KPICard
            title="Jornadas Finalizadas"
            value={kpis.finalizadas}
            icon={<CheckCircle className="w-6 h-6" />}
            trend={{ value: 3, positive: true }}
            color="success"
          />
        </div>

        {/* Secondary KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <KPICard
            title="Sin Señal"
            value={kpis.sinSeñal}
            icon={<AlertTriangle className="w-6 h-6" />}
            description={`${formatPercentage((kpis.sinSeñal / repartidores.length) * 100)} del total`}
            color="warning"
          />
          <KPICard
            title="Alertas Abiertas"
            value={kpis.alertasAbiertas}
            icon={<AlertTriangle className="w-6 h-6" />}
            description="Requieren atención"
            color="danger"
          />
          <KPICard
            title="Cumplimiento Tracking"
            value={formatPercentage(kpis.cumplimiento)}
            icon={<TrendingUp className="w-6 h-6" />}
            description="Datos validados"
            color="success"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Jornadas por hora */}
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Jornadas por Hora</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={jornadasPorHora}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="hora" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip contentStyle={{ backgroundColor: "#FAFAFA", border: "1px solid #E2E8F0" }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="jornadas"
                  stroke="#6366F1"
                  strokeWidth={2}
                  dot={false}
                  name="Total"
                />
                <Line
                  type="monotone"
                  dataKey="completadas"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={false}
                  name="Completadas"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* KM por ciudad */}
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">KM Recorridos por Ciudad (Top 10)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={kmPorCiudad}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="ciudad" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip contentStyle={{ backgroundColor: "#FAFAFA", border: "1px solid #E2E8F0" }} />
                <Bar dataKey="km" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Estados y últimas jornadas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Estados de repartidores */}
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Estado Repartidores</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={estadosRepartidores}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {estadosRepartidores.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Últimas jornadas */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Últimas Jornadas</h3>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {ultimasJornadas.map((j) => (
                <div key={j.id} className="p-3 bg-bg-primary rounded-lg hover:bg-white border border-border-color transition-colors cursor-pointer">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-text-primary truncate">
                        {j.repartidorNombre}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {j.ciudad} • {j.cliente}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold text-text-primary">
                        {formatKilometers(j.kmRecorridos)}
                      </p>
                      <StatusBadge status={j.estado as any} size="sm" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
