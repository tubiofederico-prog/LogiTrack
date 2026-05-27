import { Reporte } from "@/lib/types";
import { getRandomNumber } from "@/lib/utils";

function generateReporte(index: number): Reporte {
  const tipos = ["cliente", "ciudad", "repartidor", "jornada", "kilometraje", "incidencias", "productividad"] as const;
  const tipo = tipos[Math.floor(Math.random() * tipos.length)];

  const estados = ["disponible", "generando", "error", "enviado"] as const;
  const estado = estados[Math.floor(Math.random() * estados.length)];

  const nombres: Record<string, string> = {
    cliente: "Reporte de Actividad - Cliente",
    ciudad: "Análisis Operativo - Ciudad",
    repartidor: "Desempeño Individual - Repartidor",
    jornada: "Detalles de Jornada",
    kilometraje: "Facturación de Kilometraje",
    incidencias: "Registro de Incidencias",
    productividad: "Índices de Productividad",
  };

  const fechaGeneracion = new Date(Date.now() - getRandomNumber(0, 2592000000));
  const fechaInicio = new Date(fechaGeneracion);
  fechaInicio.setDate(fechaInicio.getDate() - getRandomNumber(7, 30));
  const fechaFin = fechaGeneracion;

  return {
    id: `rpt-${String(index).padStart(5, "0")}`,
    tipo: tipo as any,
    nombre: nombres[tipo],
    descripcion: `Reporte generado automáticamente para análisis de ${tipo}`,
    fechaGeneracion,
    fechaInicio,
    fechaFin,
    estado: estado as any,
    usuarioCreador: ["Admin", "Operaciones", "Comercial"][Math.floor(Math.random() * 3)],
    formatos: ["csv", "pdf", "excel"],
    destinatarios: ["client@email.com", "admin@logitrack.mx"],
    permisoCompartir: true,
    etiquetas: [tipo, "mensual", "verificado"],
    datosResumen: {
      totalJornadas: getRandomNumber(50, 200),
      kmTotal: getRandomNumber(1000, 5000),
      costoPorKm: getRandomNumber(11, 15),
      ingresoEstimado: getRandomNumber(10000, 75000),
    },
  };
}

export const reportes: Reporte[] = Array.from({ length: 40 }, (_, i) => generateReporte(i));
