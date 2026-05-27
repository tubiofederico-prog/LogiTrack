"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { repartidores, jornadas } from "@/lib/mock-data";
import { Phone, Mail, MapPin, Zap } from "lucide-react";

export default async function RepartidorDetalle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const repartidor = repartidores.find((r) => r.id === id) || repartidores[0];
  const suJornadas = jornadas.filter((j) => j.repartidorId === repartidor.id).slice(0, 10);

  return (
    <div>
      <PageHeader
        title={`${repartidor.nombre} ${repartidor.apellido}`}
        description={`${repartidor.numeroEmpleado} - ${repartidor.ciudad}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Repartidores", href: "/repartidores" },
          { label: repartidor.nombre },
        ]}
      />

      <div className="p-6 space-y-6">
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-xs text-text-secondary font-semibold mb-2 uppercase">ESTADO ACTUAL</p>
            <StatusBadge status={repartidor.estado} size="lg" dot={true} />
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-xs text-text-secondary font-semibold mb-2 uppercase">KM HOY</p>
            <p className="text-2xl font-bold text-text-primary">{repartidor.kmRecorridosHoy}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-xs text-text-secondary font-semibold mb-2 uppercase">JORNADAS COMPLETADAS</p>
            <p className="text-2xl font-bold text-text-primary">{repartidor.jornadasCompletadas}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-xs text-text-secondary font-semibold mb-2 uppercase">TIPO VEHÍCULO</p>
            <p className="text-lg font-bold text-text-primary capitalize">{repartidor.tipoVehiculo}</p>
          </div>
        </div>

        {/* Información personal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-6">Información Personal</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-primary" />
                <div>
                  <p className="text-xs text-text-secondary">Teléfono</p>
                  <p className="font-semibold text-text-primary">{repartidor.telefonoContacto}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent-primary" />
                <div>
                  <p className="text-xs text-text-secondary">Email</p>
                  <p className="font-semibold text-text-primary">{repartidor.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-accent-primary" />
                <div>
                  <p className="text-xs text-text-secondary">Ciudad</p>
                  <p className="font-semibold text-text-primary">{repartidor.ciudad}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-accent-primary" />
                <div>
                  <p className="text-xs text-text-secondary">Dispositivo</p>
                  <p className="font-semibold text-text-primary">{repartidor.dispositivo}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-6">Asignación</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Cliente Asignado</p>
                <p className="text-lg font-bold text-text-primary">{repartidor.clienteAsignado}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Número de Empleado</p>
                <p className="text-lg font-bold text-text-primary">{repartidor.numeroEmpleado}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Sistema Operativo</p>
                <p className="text-lg font-bold text-text-primary">{repartidor.sistemaOperativo}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Jornadas recientes */}
        {suJornadas.length > 0 && (
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Últimas Jornadas</h3>
            <div className="space-y-2">
              {suJornadas.map((j) => (
                <div key={j.id} className="p-3 bg-bg-primary rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-text-primary text-sm">{j.cliente}</p>
                    <p className="text-xs text-text-secondary">{j.ciudad}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-text-primary">{j.kmRecorridos}km</p>
                    <StatusBadge status={j.estado} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Acciones */}
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
            Ver Jornadas
          </button>
          <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
            Ver Ubicación Actual
          </button>
          <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
            Asignar Cliente
          </button>
          <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
            Generar Reporte
          </button>
        </div>
      </div>
    </div>
  );
}
