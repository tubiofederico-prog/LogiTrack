"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { clientes } from "@/lib/mock-data";
import { Mail, Phone } from "lucide-react";

export default async function ClienteDetalle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cliente = clientes.find((c) => c.id === id) || clientes[0];

  return (
    <div>
      <PageHeader
        title={cliente.nombre}
        description={`${cliente.razonSocial} - ${cliente.ciudad}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Clientes", href: "/clientes" },
          { label: cliente.nombre },
        ]}
      />

      <div className="p-6 space-y-6">
        {/* Info General */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-text-primary">Información General</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-1">RFC</p>
                <p className="font-semibold text-text-primary">{cliente.rfc}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent-primary" />
                <div>
                  <p className="text-xs text-text-secondary">Email</p>
                  <p className="font-semibold text-text-primary">{cliente.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-primary" />
                <div>
                  <p className="text-xs text-text-secondary">Teléfono</p>
                  <p className="font-semibold text-text-primary">{cliente.telefonoContacto}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Operaciones</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Repartidores</p>
                <p className="text-2xl font-bold text-text-primary">{cliente.repartidoresAsignados}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Ciudades</p>
                <p className="text-2xl font-bold text-text-primary">{cliente.ciudadesOperativas.length}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">Jornadas Hoy</p>
                <p className="text-2xl font-bold text-text-primary">{cliente.jornadasHoy}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-2">KM Facturables</p>
                <p className="text-2xl font-bold text-text-primary">{cliente.kmFacturables}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ciudades y Repartidores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Ciudades Operativas</h3>
            <div className="space-y-2">
              {cliente.ciudadesOperativas.map((c) => (
                <div key={c} className="p-2 bg-bg-primary rounded text-sm font-semibold text-text-primary">
                  {c}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Tarificación</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Tarifa por KM:</span>
                <span className="font-bold text-text-primary">${cliente.tarifaPorKm.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Tipo Contrato:</span>
                <span className="font-bold text-text-primary capitalize">{cliente.tipoContrato}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Acceso Portal:</span>
                <span className={`font-bold ${cliente.accesoPortal ? "text-green-700" : "text-red-700"}`}>
                  {cliente.accesoPortal ? "Activo" : "Inactivo"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
            Ver Dashboard Cliente
          </button>
          <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
            Generar Reporte
          </button>
          <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
            Descargar Datos
          </button>
          <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
            Configurar Acceso
          </button>
        </div>
      </div>
    </div>
  );
}
