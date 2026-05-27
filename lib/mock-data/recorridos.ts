import { Recorrido } from "@/lib/types";
import { getRandomNumber } from "@/lib/utils";

function generateRecorrido(index: number): Recorrido {
  const latitudes = [19.4326, 20.6595, 25.6866, 19.0327, 20.5888];
  const longitudes = [-99.1332, -103.2494, -100.3161, -98.2364, -100.3898];

  const idx = index % latitudes.length;
  const baseLat = latitudes[idx];
  const baseLng = longitudes[idx];

  const distanciaTotal = getRandomNumber(80, 200);
  const distanciaValidada = Math.floor(distanciaTotal * getRandomNumber(85, 99) / 100);

  return {
    id: `rec-${String(index).padStart(5, "0")}`,
    jornada: `jorn-${String(getRandomNumber(0, 149)).padStart(5, "0")}`,
    repartidor: `rep-${String(getRandomNumber(0, 49)).padStart(4, "0")}`,
    ciudad: ["Ciudad de México", "Guadalajara", "Monterrey", "Puebla", "Querétaro"][idx],
    fechaInicio: new Date(Date.now() - Math.random() * 604800000),
    fechaFin: new Date(Date.now() - Math.random() * 604800000),
    distanciaTotal,
    distanciaValidada,
    distanciaEstimada: distanciaTotal + getRandomNumber(-10, 10),
    diferencia: distanciaTotal - distanciaValidada,
    puntoInicio: {
      lat: baseLat,
      lng: baseLng,
      nombre: "Centro de Distribución",
    },
    puntoFin: {
      lat: baseLat + (Math.random() - 0.5) * 0.1,
      lng: baseLng + (Math.random() - 0.5) * 0.1,
      nombre: "Centro de Distribución",
    },
    pausasIntermedias: Array.from({ length: getRandomNumber(2, 4) }, (_, i) => ({
      id: `pausa-${i}`,
      ubicacion: {
        lat: baseLat + (Math.random() - 0.5) * 0.05,
        lng: baseLng + (Math.random() - 0.5) * 0.05,
      },
      duracion: getRandomNumber(10, 30),
      timestamp: new Date(),
      tipo: ["cliente", "descanso", "carga"][Math.floor(Math.random() * 3)] as any,
    })),
    velocidadPromedio: getRandomNumber(30, 60),
    tiempoEnMovimiento: getRandomNumber(180, 480),
    tiempoDetenido: getRandomNumber(30, 120),
    calidadGPS: getRandomNumber(75, 100),
    ruta: Array.from({ length: getRandomNumber(10, 20) }, () => ({
      lat: baseLat + (Math.random() - 0.5) * 0.1,
      lng: baseLng + (Math.random() - 0.5) * 0.1,
    })),
  };
}

export const recorridos: Recorrido[] = Array.from({ length: 100 }, (_, i) => generateRecorrido(i));
