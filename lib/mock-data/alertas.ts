import { Alerta } from "@/lib/types";
import { getRandomNumber } from "@/lib/utils";

const tipos = [
  "gps_desconectado",
  "bateria_baja",
  "jornada_sin_finalizar",
  "recorrido_incompleto",
  "km_atipico",
  "repartidor_sin_señal",
  "error_sync",
  "dispositivo_fuera_cobertura",
] as const;

const ciudades = ["Ciudad de México", "Guadalajara", "Monterrey", "Puebla", "Querétaro"];

function generateAlerta(index: number): Alerta {
  const tipo = tipos[Math.floor(Math.random() * tipos.length)];
  const prioridades = ["alta", "alta", "media", "baja"] as const;
  const prioridad = prioridades[Math.floor(Math.random() * prioridades.length)];

  const estados = ["abierta", "en_revision", "resuelta", "resuelta"] as const;
  const estado = estados[Math.floor(Math.random() * estados.length)];

  const titles: Record<string, string> = {
    gps_desconectado: "GPS desconectado",
    bateria_baja: "Batería baja detectada",
    jornada_sin_finalizar: "Jornada no finalizada",
    recorrido_incompleto: "Recorrido incompleto",
    km_atipico: "Kilometraje anómalo",
    repartidor_sin_señal: "Repartidor sin señal",
    error_sync: "Error de sincronización",
    dispositivo_fuera_cobertura: "Dispositivo fuera de cobertura",
  };

  const descriptions: Record<string, string> = {
    gps_desconectado: "El dispositivo ha perdido conexión GPS",
    bateria_baja: "Nivel de batería inferior al 20%",
    jornada_sin_finalizar: "La jornada aún no ha sido finalizada",
    recorrido_incompleto: "El recorrido tiene gaps importantes",
    km_atipico: "Kilometraje fuera del rango esperado",
    repartidor_sin_señal: "Sin contacto por más de 10 minutos",
    error_sync: "Fallo al sincronizar datos",
    dispositivo_fuera_cobertura: "Dispositivo fuera del área de cobertura",
  };

  return {
    id: `alrt-${String(index).padStart(5, "0")}`,
    tipo: tipo as any,
    repartidorId: `rep-${String(getRandomNumber(0, 49)).padStart(4, "0")}`,
    repartidorNombre: `Carlos ${["González", "Rodríguez", "Martínez"][Math.floor(Math.random() * 3)]}`,
    ciudad: ciudades[Math.floor(Math.random() * ciudades.length)],
    prioridad,
    estado,
    titulo: titles[tipo],
    descripcion: descriptions[tipo],
    fechaCreacion: new Date(Date.now() - getRandomNumber(0, 604800000)),
    fechaResolucion: estado === "resuelta" ? new Date(Date.now() - getRandomNumber(0, 300000000)) : undefined,
    detalles: {
      timestamp: new Date().toISOString(),
      ubicacion: { lat: 19.4326, lng: -99.1332 },
      dispositivo: "Samsung A12",
      nivelBateria: getRandomNumber(5, 95),
    },
    responsableAsignado: estado !== "abierta" ? "Admin" : undefined,
    comentarios: estado !== "abierta" ? [
      {
        id: "cmt-1",
        usuario: "Admin",
        timestamp: new Date(),
        contenido: "Se ha validado la alerta y se tomaron acciones correctivas.",
      },
    ] : [],
  };
}

export const alertas: Alerta[] = Array.from({ length: 50 }, (_, i) => generateAlerta(i));
