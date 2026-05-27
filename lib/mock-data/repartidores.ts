import { Repartidor } from "@/lib/types";

const nombres = [
  "Carlos", "Miguel", "Juan", "Luis", "Francisco", "Angel", "Jorge", "Ricardo",
  "Roberto", "Antonio", "Enrique", "Raúl", "Pedro", "Manuel", "Fernando", "Sergio",
  "David", "Javier", "Pablo", "Alfonso", "Andrés", "Héctor", "Ignacio", "Jesús",
  "Julio", "Marco", "Oscar", "Patricio", "Ramón", "Salvador", "Tomás", "Vicente",
  "Víctor", "Wilfrido", "Xavier", "Yaneth", "Zeferino", "Alberto", "Benito",
  "Claudio", "Danilo", "Esteban", "Fabio", "Galo", "Hilario", "Iván", "Jaime",
];

const apellidos = [
  "González", "Rodríguez", "Martínez", "García", "López", "Hernández", "Pérez",
  "Sánchez", "Flores", "Cruz", "Morales", "Gutiérrez", "Ortiz", "Vargas", "Reyes",
  "Castro", "Romero", "Medina", "Castillo", "Herrera", "Ruiz", "Diaz", "Ochoa",
  "Campos", "Serrano", "Torres", "Jiménez", "Molina", "Salazar", "Vega", "Valenzuela",
];

const ciudades = [
  "cdmx", "gdl", "mty", "puebla", "queretaro", "toluca", "merida", "tijuana",
  "leon", "cancun", "slp", "aguascalientes", "chihuahua", "veracruz", "morelia",
  "saltillo", "hermosillo", "torreon", "culiacan", "acapulco",
];

const clientes = [
  "Amazon", "Liverpool", "Coppel", "OXXO", "Mercado Libre", "Bepensa",
  "Heineken", "FEMSA", "Walmart", "Farmacias del Ahorro",
];

const dispositivos = ["Samsung A12", "Xiaomi Redmi 9", "Motorola G8", "Samsung J5", "Xiaomi Redmi 8", "Motorola E6"];

function generateRepartidor(index: number): Repartidor {
  const nombre = nombres[Math.floor(Math.random() * nombres.length)];
  const apellido = apellidos[Math.floor(Math.random() * apellidos.length)];
  const ciudad = ciudades[Math.floor(Math.random() * ciudades.length)];
  const cliente = clientes[Math.floor(Math.random() * clientes.length)];
  const dispositivo = dispositivos[Math.floor(Math.random() * dispositivos.length)];

  const estados: Array<"activo" | "pausado" | "finalizado" | "sin_conexion" | "bateria_baja" | "gps_inestable"> = [
    "activo", "activo", "activo", "activo", "pausado", "finalizado", "sin_conexion", "bateria_baja", "gps_inestable"
  ];
  const estado = estados[Math.floor(Math.random() * estados.length)];

  const vehiculos: Array<"motocicleta" | "auto" | "minivan"> = ["motocicleta", "motocicleta", "motocicleta", "motocicleta", "motocicleta", "motocicleta", "motocicleta", "auto", "minivan"];
  const tipoVehiculo = vehiculos[Math.floor(Math.random() * vehiculos.length)];

  return {
    id: `rep-${String(index).padStart(4, "0")}`,
    nombre,
    apellido,
    ciudad,
    clienteAsignado: cliente,
    estado,
    tipoVehiculo,
    dispositivo,
    sistemaOperativo: "Android 11+",
    ultimaConexion: new Date(Date.now() - Math.random() * 3600000),
    kmRecorridosHoy: Math.floor(Math.random() * 250) + 30,
    jornadasCompletadas: Math.floor(Math.random() * 15) + 1,
    telefonoContacto: `+55${Math.floor(Math.random() * 900000000) + 100000000}`,
    email: `${nombre.toLowerCase()}.${apellido.toLowerCase()}@logitrack.mx`,
    numeroEmpleado: `EMP-${String(index).padStart(5, "0")}`,
  };
}

export const repartidores: Repartidor[] = Array.from({ length: 50 }, (_, i) => generateRepartidor(i));
