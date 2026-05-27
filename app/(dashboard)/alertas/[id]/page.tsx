"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { alertas } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import { MessageSquare, User } from "lucide-react";
import { useState } from "react";

export default async function AlertaDetalle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const alerta = alertas.find((a) => a.id === id) || alertas[0];
  const [nuevoComentario, setNuevoComentario] = useState("");

  return (
    <div>
      <PageHeader
        title={alerta.titulo}
        description={`${alerta.repartidorNombre} - ${alerta.ciudad}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Alertas", href: "/alertas" },
          { label: alerta.id },
        ]}
      />

      <div className="p-6 space-y-6">
        {/* Información principal */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-text-primary mb-2">{alerta.titulo}</h3>
              <p className="text-text-secondary">{alerta.descripcion}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <StatusBadge status={alerta.prioridad} size="md" />
              <StatusBadge status={alerta.estado} size="md" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border-color">
            <div>
              <p className="text-xs text-text-secondary font-semibold uppercase mb-1">Repartidor</p>
              <p className="font-semibold text-text-primary">{alerta.repartidorNombre}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary font-semibold uppercase mb-1">Fecha de Creación</p>
              <p className="font-semibold text-text-primary">{formatDateTime(alerta.fechaCreacion)}</p>
            </div>
            {alerta.fechaResolucion && (
              <div>
                <p className="text-xs text-text-secondary font-semibold uppercase mb-1">Fecha de Resolución</p>
                <p className="font-semibold text-text-primary">{formatDateTime(alerta.fechaResolucion)}</p>
              </div>
            )}
          </div>
        </div>

        {/* Detalles técnicos */}
        {Object.keys(alerta.detalles).length > 0 && (
          <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-4">Detalles Técnicos</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(alerta.detalles).map(([key, value]) => (
                <div key={key} className="p-3 bg-bg-primary rounded-lg">
                  <p className="text-xs text-text-secondary font-semibold uppercase mb-1">{key}</p>
                  <p className="font-semibold text-text-primary text-sm">{String(value)}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Comentarios */}
        <div className="bg-white rounded-lg border border-border-color p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Comentarios ({alerta.comentarios.length})
          </h3>

          <div className="space-y-3 mb-6">
            {alerta.comentarios.map((c) => (
              <div key={c.id} className="p-3 bg-bg-primary rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-accent-primary" />
                  <span className="font-semibold text-text-primary text-sm">{c.usuario}</span>
                  <span className="text-xs text-text-secondary">{formatDateTime(c.timestamp)}</span>
                </div>
                <p className="text-sm text-text-secondary">{c.contenido}</p>
              </div>
            ))}
          </div>

          {alerta.estado !== "resuelta" && (
            <div className="space-y-3 pt-4 border-t border-border-color">
              <textarea
                value={nuevoComentario}
                onChange={(e) => setNuevoComentario(e.target.value)}
                placeholder="Añadir comentario..."
                className="w-full px-4 py-3 border border-border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50 resize-none"
                rows={3}
              />
              <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
                Comentar
              </button>
            </div>
          )}
        </div>

        {/* Acciones */}
        {alerta.estado !== "resuelta" && (
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold">
              Marcar como Resuelto
            </button>
            <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
              Asignar Responsable
            </button>
            <button className="px-4 py-2 bg-white border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors text-sm font-semibold">
              Ver Jornada Relacionada
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
