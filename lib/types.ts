// Ciudades y ubicación
export type Ciudad = {
  id: string;
  nombre: string;
  estado: string;
  repartidoresActivos: number;
  jornadasHoy: number;
  kmRecorridos: number;
  ultimaActualizacion: Date;
  latitud: number;
  longitud: number;
};

// Estados de repartidor
export type EstadoRepartidor = 'activo' | 'pausado' | 'finalizado' | 'sin_conexion' | 'bateria_baja' | 'gps_inestable';

// Repartidor / Delivery Driver
export type Repartidor = {
  id: string;
  nombre: string;
  apellido: string;
  ciudad: string;
  clienteAsignado: string;
  estado: EstadoRepartidor;
  tipoVehiculo: 'motocicleta' | 'auto' | 'minivan';
  dispositivo: string;
  sistemaOperativo: string;
  ultimaConexion: Date;
  kmRecorridosHoy: number;
  jornadasCompletadas: number;
  telefonoContacto: string;
  email: string;
  fotoPerfil?: string;
  numeroEmpleado: string;
};

// Estados de jornada
export type EstadoJornada = 'pendiente' | 'en_curso' | 'finalizada' | 'incompleta' | 'con_incidencia';

// Jornada laboral
export type Jornada = {
  id: string;
  repartidorId: string;
  repartidorNombre: string;
  ciudadId: string;
  ciudad: string;
  clienteId: string;
  cliente: string;
  horaInicio: Date;
  horaFin: Date;
  duracionMinutos: number;
  kmRecorridos: number;
  kmValidados: number;
  kmEstimados: number;
  estado: EstadoJornada;
  pausas: Pausa[];
  eventos: EventoJornada[];
  incidencias: string[];
  ultimoSync: Date;
  tiempoEnMovimiento: number; // segundos
  tiempoDetenido: number; // segundos
  velocidadPromedio: number;
  calidadGPS: 'excelente' | 'buena' | 'regular' | 'pobre';
};

export type Pausa = {
  id: string;
  inicio: Date;
  fin: Date;
  duracion: number;
  razon?: string;
};

export type EventoJornada = {
  id: string;
  tipo: 'inicio' | 'pausa' | 'fin' | 'alerta' | 'sync' | 'desconexion' | 'reconexion';
  timestamp: Date;
  descripcion: string;
  ubicacion?: { lat: number; lng: number };
};

// Recorridos y rutas
export type Recorrido = {
  id: string;
  jornada: string;
  repartidor: string;
  ciudad: string;
  fechaInicio: Date;
  fechaFin: Date;
  distanciaTotal: number;
  distanciaValidada: number;
  distanciaEstimada: number;
  diferencia: number;
  puntoInicio: { lat: number; lng: number; nombre: string };
  puntoFin: { lat: number; lng: number; nombre: string };
  pausasIntermedias: PausaIntermedia[];
  velocidadPromedio: number;
  tiempoEnMovimiento: number;
  tiempoDetenido: number;
  calidadGPS: number; // 0-100%
  ruta: { lat: number; lng: number }[];
};

export type PausaIntermedia = {
  id: string;
  ubicacion: { lat: number; lng: number };
  duracion: number;
  timestamp: Date;
  tipo: 'cliente' | 'descanso' | 'carga' | 'otro';
};

// Clientes B2B
export type ClienteB2B = {
  id: string;
  nombre: string;
  razonSocial: string;
  rfc: string;
  ciudad: string;
  contacto: string;
  email: string;
  telefonoContacto: string;
  repartidoresAsignados: number;
  ciudadesOperativas: string[];
  jornadasHoy: number;
  kmFacturables: number;
  tarifaPorKm: number;
  tipoContrato: 'basico' | 'premium' | 'enterprise';
  accesoPortal: boolean;
  ultimaActualizacion: Date;
  logo?: string;
};

// Alertas e incidencias
export type TipoAlerta = 'gps_desconectado' | 'bateria_baja' | 'jornada_sin_finalizar' | 'recorrido_incompleto' | 'km_atipico' | 'repartidor_sin_señal' | 'error_sync' | 'dispositivo_fuera_cobertura';

export type PrioridadAlerta = 'alta' | 'media' | 'baja';

export type EstadoAlerta = 'abierta' | 'en_revision' | 'resuelta';

export type Alerta = {
  id: string;
  tipo: TipoAlerta;
  repartidorId: string;
  repartidorNombre: string;
  ciudad: string;
  prioridad: PrioridadAlerta;
  estado: EstadoAlerta;
  titulo: string;
  descripcion: string;
  fechaCreacion: Date;
  fechaResolucion?: Date;
  detalles: Record<string, any>;
  responsableAsignado?: string;
  comentarios: Comentario[];
};

export type Comentario = {
  id: string;
  usuario: string;
  timestamp: Date;
  contenido: string;
};

// Reportes
export type TipoReporte = 'cliente' | 'ciudad' | 'repartidor' | 'jornada' | 'kilometraje' | 'incidencias' | 'productividad' | 'personalizado';

export type EstadoReporte = 'pendiente' | 'generando' | 'disponible' | 'enviado' | 'error';

export type Reporte = {
  id: string;
  tipo: TipoReporte;
  nombre: string;
  descripcion: string;
  fechaGeneracion: Date;
  fechaInicio: Date;
  fechaFin: Date;
  estado: EstadoReporte;
  usuarioCreador: string;
  formatos: ('pdf' | 'csv' | 'excel')[];
  destinatarios: string[];
  permisoCompartir: boolean;
  etiquetas: string[];
  datosResumen?: Record<string, any>;
};

// Integraciones
export type EstadoIntegracion = 'activa' | 'pendiente' | 'error' | 'no_configurada';

export type Integracion = {
  id: string;
  nombre: string;
  tipo: 'rrhh' | 'nomina' | 'power_bi' | 'tms' | 'webhook' | 'api';
  estado: EstadoIntegracion;
  ultimaSincronizacion: Date;
  registrosEnviados: number;
  erroresRecientes: IntegracionError[];
  configuracion: {
    endpoint?: string;
    apiKey?: string;
    formato?: string;
    frecuencia?: string;
  };
  logs: LogIntegracion[];
};

export type IntegracionError = {
  id: string;
  timestamp: Date;
  codigo: string;
  mensaje: string;
  detalles: Record<string, any>;
};

export type LogIntegracion = {
  id: string;
  timestamp: Date;
  accion: string;
  estado: 'exitoso' | 'error' | 'advertencia';
  registros: number;
  duracion: number; // ms
};

// Usuarios internos
export type RolUsuario = 'admin' | 'operaciones' | 'supervisor_ciudad' | 'comercial' | 'cliente_externo' | 'lectura_solo';

export type Usuario = {
  id: string;
  nombre: string;
  email: string;
  rol: RolUsuario;
  telefonoContacto?: string;
  ciudadesAsignadas?: string[];
  clientesAsignados?: string[];
  estado: 'activo' | 'inactivo';
  ultimoAcceso: Date;
  fechaCreacion: Date;
  fotoPerfil?: string;
};

// Empresa / Perfil
export type Empresa = {
  nombre: string;
  razonSocial: string;
  rfc: string;
  email: string;
  telefonoContacto: string;
  ciudadesOperativas: string[];
  volumenActual: number; // jornadas/día
  proyeccionCrecimiento: number; // %
  repartidoresTotales: number;
  clientesTotales: number;
  kmPromedioMensual: number;
  logo?: string;
};

// Dashboard KPIs
export type KPIData = {
  jornadasActivas: number;
  repartidoresConectados: number;
  kmRecorridosHoy: number;
  jornadasFinalizadas: number;
  repartidoresSinSeñal: number;
  alertasOperativas: number;
  promKmPorJornada: number;
  cumplimientoTracking: number; // %
  tiempoPromedioJornada: number;
  velocidadPromedio: number;
};
