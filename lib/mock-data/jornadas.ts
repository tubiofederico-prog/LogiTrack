import { Jornada, EventoJornada, Pausa } from "@/lib/types";
import { getRandomNumber, getRandomElement } from "@/lib/utils";

const ciudadesMap: { [key: string]: string } = {
  "cdmx": "Ciudad de México",
  "gdl": "Guadalajara",
  "mty": "Monterrey",
  "puebla": "Puebla",
  "queretaro": "Querétaro",
  "toluca": "Toluca",
  "merida": "Mérida",
  "tijuana": "Tijuana",
  "leon": "León",
  "cancun": "Cancún",
  "slp": "San Luis Potosí",
  "aguascalientes": "Aguascalientes",
  "chihuahua": "Chihuahua",
  "veracruz": "Veracruz",
  "morelia": "Morelia",
  "saltillo": "Saltillo",
  "hermosillo": "Hermosillo",
  "torreon": "Torreón",
  "culiacan": "Culiacán",
  "acapulco": "Acapulco",
};

const clientes = [
  "Amazon", "Liverpool", "Coppel", "OXXO", "Mercado Libre", "Bepensa",
  "Heineken", "FEMSA", "Walmart", "Farmacias del Ahorro",
];

function generateEventos(inicio: Date, fin: Date): EventoJornada[] {
  const eventos: EventoJornada[] = [];

  eventos.push({
    id: `evt-inicio-${Math.random()}`,
    tipo: "inicio",
    timestamp: inicio,
    descripcion: "Jornada iniciada",
  });

  let current = new Date(inicio);
  while (current < fin) {
    current = new Date(current.getTime() + getRandomNumber(15, 60) * 60000);
    if (current < fin) {
      const tipos: Array<"pausa" | "sync" | "desconexion" | "reconexion"> = ["sync", "sync", "sync", "pausa", "desconexion"];
      const tipo = tipos[Math.floor(Math.random() * tipos.length)];
      eventos.push({
        id: `evt-${Math.random()}`,
        tipo,
        timestamp: current,
        descripcion: tipo === "pausa" ? "Pausa detectada" : tipo === "sync" ? "Sincronización exitosa" : tipo === "desconexion" ? "Desconexión" : "Reconexión",
      });
    }
  }

  eventos.push({
    id: `evt-fin-${Math.random()}`,
    tipo: "fin",
    timestamp: fin,
    descripcion: "Jornada finalizada",
  });

  return eventos;
}

function generatePausas(inicio: Date, fin: Date): Pausa[] {
  const pausas: Pausa[] = [];
  const numPausas = getRandomNumber(2, 5);

  for (let i = 0; i < numPausas; i++) {
    const pausaInicio = new Date(inicio.getTime() + Math.random() * (fin.getTime() - inicio.getTime()));
    const pausaDuracion = getRandomNumber(10, 30) * 60000;
    const pausaFin = new Date(pausaInicio.getTime() + pausaDuracion);

    if (pausaFin < fin) {
      pausas.push({
        id: `pausa-${i}`,
        inicio: pausaInicio,
        fin: pausaFin,
        duracion: pausaDuracion / 60000, // minutes
        razon: ["descanso", "comida", "carga", "otro"][Math.floor(Math.random() * 4)],
      });
    }
  }

  return pausas;
}

function generateJornada(index: number): Jornada {
  const horaInicio = new Date();
  horaInicio.setHours(getRandomNumber(6, 12), getRandomNumber(0, 59), 0);
  horaInicio.setDate(horaInicio.getDate() - getRandomNumber(0, 7)); // últimos 7 días

  const duracionMinutos = getRandomNumber(360, 720); // 6-12 horas
  const horaFin = new Date(horaInicio.getTime() + duracionMinutos * 60000);

  const kmRecorridos = getRandomNumber(80, 250);
  const kmValidados = Math.floor(kmRecorridos * getRandomNumber(85, 99) / 100);

  const ciudadId = Object.keys(ciudadesMap)[Math.floor(Math.random() * Object.keys(ciudadesMap).length)];
  const ciudad = ciudadesMap[ciudadId];

  const estados: Array<"pendiente" | "en_curso" | "finalizada" | "incompleta" | "con_incidencia"> = [
    "finalizada", "finalizada", "finalizada", "finalizada", "finalizada", "finalizada", "en_curso", "incompleta", "con_incidencia"
  ];
  const estado = estados[Math.floor(Math.random() * estados.length)];

  const calidadGPS: Array<"excelente" | "buena" | "regular" | "pobre"> = ["excelente", "excelente", "excelente", "buena", "buena", "regular", "pobre"];
  const gps = calidadGPS[Math.floor(Math.random() * calidadGPS.length)];

  const pausas = generatePausas(horaInicio, horaFin);
  const tiempoEnPausa = pausas.reduce((sum, p) => sum + p.duracion, 0) * 60;
  const tiempoEnMovimiento = duracionMinutos * 60 - tiempoEnPausa;

  return {
    id: `jorn-${String(index).padStart(5, "0")}`,
    repartidorId: `rep-${String(getRandomNumber(0, 49)).padStart(4, "0")}`,
    repartidorNombre: `${["Carlos", "Miguel", "Juan", "Luis"][Math.floor(Math.random() * 4)]} ${["González", "Rodríguez", "Martínez"][Math.floor(Math.random() * 3)]}`,
    ciudadId: ciudadId,
    ciudad: ciudad,
    clienteId: getRandomElement(clientes).toLowerCase().replace(" ", "-"),
    cliente: getRandomElement(clientes),
    horaInicio,
    horaFin,
    duracionMinutos,
    kmRecorridos,
    kmValidados,
    kmEstimados: kmRecorridos + getRandomNumber(-10, 10),
    estado,
    pausas,
    eventos: generateEventos(horaInicio, horaFin),
    incidencias: estado === "con_incidencia" ? ["GPS inestable", "Batería baja"] : [],
    ultimoSync: new Date(),
    tiempoEnMovimiento,
    tiempoDetenido: tiempoEnPausa,
    velocidadPromedio: tiempoEnMovimiento > 0 ? (kmRecorridos * 3600) / tiempoEnMovimiento : 0,
    calidadGPS: gps,
  };
}

export const jornadas: Jornada[] = Array.from({ length: 150 }, (_, i) => generateJornada(i));

// Filtros helpers
export function filterJornadasByCity(ciudad: string): Jornada[] {
  return jornadas.filter(j => j.ciudad.toLowerCase().includes(ciudad.toLowerCase()));
}

export function filterJornadasByRepartidor(repartidorNombre: string): Jornada[] {
  return jornadas.filter(j => j.repartidorNombre.toLowerCase().includes(repartidorNombre.toLowerCase()));
}

export function filterJornadasByClient(cliente: string): Jornada[] {
  return jornadas.filter(j => j.cliente.toLowerCase() === cliente.toLowerCase());
}

export function getJornadasActivas(): Jornada[] {
  return jornadas.filter(j => j.estado === "en_curso");
}

export function getJornadasFinalizadas(): Jornada[] {
  return jornadas.filter(j => j.estado === "finalizada");
}
