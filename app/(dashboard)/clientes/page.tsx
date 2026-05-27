"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { clientes } from "@/lib/mock-data";
import Link from "next/link";
import { Building2, Users, MapPin, TrendingUp } from "lucide-react";

export default function ClientesPage() {
  return (
    <div>
      <PageHeader
        title="Clientes B2B"
        description="Gestión de clientes corporativos"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Clientes" }]}
      />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">CLIENTES ACTIVOS</p>
            <p className="text-3xl font-bold text-text-primary">{clientes.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">REPARTIDORES ASIGNADOS</p>
            <p className="text-3xl font-bold text-text-primary">
              {clientes.reduce((sum, c) => sum + c.repartidoresAsignados, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">KM FACTURABLES</p>
            <p className="text-3xl font-bold text-text-primary">
              {clientes.reduce((sum, c) => sum + c.kmFacturables, 0)}
            </p>
          </div>
        </div>

        {/* Grid de clientes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clientes.map((c) => (
            <Link
              key={c.id}
              href={`/clientes/${c.id}`}
              className="bg-white rounded-lg border border-border-color p-6 shadow-sm hover:shadow-md hover:border-accent-primary transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded capitalize">
                  {c.tipoContrato}
                </div>
              </div>

              <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-accent-primary transition-colors">
                {c.nombre}
              </h3>
              <p className="text-xs text-text-secondary mb-4">{c.ciudad}</p>

              <div className="space-y-3 mb-4 pt-4 border-t border-border-color">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Users className="w-4 h-4" />
                    Repartidores
                  </div>
                  <span className="font-semibold text-text-primary">{c.repartidoresAsignados}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <MapPin className="w-4 h-4" />
                    Ciudades
                  </div>
                  <span className="font-semibold text-text-primary">{c.ciudadesOperativas.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <TrendingUp className="w-4 h-4" />
                    KM Facturables
                  </div>
                  <span className="font-semibold text-text-primary">{c.kmFacturables}</span>
                </div>
              </div>

              <button className="w-full px-3 py-2 bg-accent-primary text-white rounded-lg text-sm font-semibold hover:bg-accent-secondary transition-colors">
                Ver Dashboard
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
