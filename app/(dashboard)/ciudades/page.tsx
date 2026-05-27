"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { ciudades } from "@/lib/mock-data";
import Link from "next/link";
import { Users, Clock, MapPin } from "lucide-react";

export default function CiudadesPage() {
  return (
    <div>
      <PageHeader
        title="Ciudades y Operación"
        description="Control de operaciones por ciudad"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Ciudades" }]}
      />

      <div className="p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">CIUDADES OPERATIVAS</p>
            <p className="text-3xl font-bold text-text-primary">{ciudades.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">REPARTIDORES TOTALES</p>
            <p className="text-3xl font-bold text-text-primary">
              {ciudades.reduce((sum, c) => sum + c.repartidoresActivos, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <p className="text-sm text-text-secondary font-semibold mb-2">KM TOTAL HOY</p>
            <p className="text-3xl font-bold text-text-primary">
              {ciudades.reduce((sum, c) => sum + c.kmRecorridos, 0)}
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ciudades.map((c) => (
            <Link
              key={c.id}
              href={`/ciudades/${c.id}`}
              className="bg-white rounded-lg border border-border-color p-6 shadow-sm hover:shadow-md hover:border-accent-primary transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-text-primary group-hover:text-accent-primary transition-colors">
                    {c.nombre}
                  </h3>
                  <p className="text-xs text-text-secondary">{c.estado}</p>
                </div>
                <MapPin className="w-5 h-5 text-accent-primary opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Users className="w-4 h-4" />
                    Repartidores
                  </div>
                  <span className="font-semibold text-text-primary">{c.repartidoresActivos}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-text-secondary">
                    <Clock className="w-4 h-4" />
                    Jornadas Hoy
                  </div>
                  <span className="font-semibold text-text-primary">{c.jornadasHoy}</span>
                </div>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-border-color">
                  <span className="text-text-secondary">KM Recorridos</span>
                  <span className="font-bold text-text-primary">{c.kmRecorridos}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
