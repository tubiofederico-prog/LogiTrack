"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { usuarios } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import { useState } from "react";
import { UserPlus } from "lucide-react";

export default function UsuariosPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <PageHeader
        title="Usuarios y Roles"
        description="Gestión de accesos y permisos"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Usuarios" }]}
        actions={
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors text-sm font-semibold flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Nuevo Usuario
          </button>
        }
      />

      <div className="p-6 space-y-6">
        {/* Tabla */}
        <div className="bg-white rounded-lg border border-border-color overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-bg-primary border-b border-border-color">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Rol
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase">
                    Último Acceso
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-text-secondary uppercase">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color">
                {usuarios.map((u) => (
                  <tr key={u.id} className="hover:bg-bg-primary transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-text-primary">{u.nombre}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{u.email}</td>
                    <td className="px-6 py-4 text-sm capitalize text-text-primary font-semibold">
                      {u.rol.replace("_", " ")}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <StatusBadge status={u.estado as any} size="sm" />
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{formatDateTime(u.ultimoAcceso)}</td>
                    <td className="px-6 py-4 text-center space-x-2">
                      <button className="text-accent-primary hover:text-accent-secondary text-sm font-semibold">
                        Editar
                      </button>
                      <button className="text-red-600 hover:text-red-700 text-sm font-semibold">
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal crear usuario */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-text-primary mb-4">Crear Nuevo Usuario</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">Nombre</label>
                <input type="text" className="w-full px-4 py-2 border border-border-color rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-border-color rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-secondary mb-2">Rol</label>
                <select className="w-full px-4 py-2 border border-border-color rounded-lg">
                  <option>Admin</option>
                  <option>Operaciones</option>
                  <option>Supervisor de Ciudad</option>
                  <option>Comercial</option>
                  <option>Cliente Externo</option>
                  <option>Lectura Solo</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-border-color text-text-primary rounded-lg hover:bg-bg-primary transition-colors font-semibold"
                >
                  Cancelar
                </button>
                <button className="flex-1 px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-colors font-semibold">
                  Crear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
