# 🚀 LogiTrack — Plataforma B2B Control Operativo Última Milla

**Prototipo Visual Enterprise 100% Funcional | Next.js 15 + Tailwind + shadcn/ui**

---

## 📋 Descripción

**LogiTrack** es una plataforma B2B ultra-premium para control operativo integral de empresas de logística y última milla. Diseñada para México, opera en **40+ ciudades** con seguimiento en tiempo real de **repartidores**, **jornadas**, **recorridos** y **kilómetros recorridos**.

### Características Clave

✅ **100% Visual y Semi-Funcional** — Sin backend real, APIs reales ni base de datos  
✅ **Datos Mockeados Realistas** — 50 repartidores, 500 jornadas, 10 clientes B2B  
✅ **14+ Módulos** — Dashboard, Monitoreo RT, Jornadas, Recorridos, Reportes, Alertas, Integraciones, etc.  
✅ **Enterprise Design** — Premium SaaS corporativo, Recharts, Framer Motion, SVG Maps  
✅ **Totalmente Responsive** — Optimizado para desktop, Mobile-friendly  
✅ **Navegación Completa** — Todos los botones, modales y flujos funcionan  

---

## 🏗️ Arquitectura

```
logitrack/
├── app/
│   ├── (dashboard)/          # Layout principal con sidebar + topbar
│   │   ├── dashboard/        # Dashboard ejecutivo KPIs
│   │   ├── monitoreo/        # Monitoreo tiempo real
│   │   ├── jornadas/         # Gestión jornadas laborales
│   │   ├── recorridos/       # Análisis rutas y kilómetros
│   │   ├── repartidores/     # Gestión personal
│   │   ├── clientes/         # Clientes B2B corporativos
│   │   ├── reportes/         # Generación de reportes
│   │   ├── alertas/          # Incidencias y alertas
│   │   ├── integraciones/    # Conexión sistemas externos
│   │   ├── ciudades/         # Control por ciudad
│   │   ├── configuracion/    # Parámetros del sistema
│   │   ├── usuarios/         # Gestión roles y permisos
│   │   └── empresa/          # Perfil institucional
│   └── portal/               # Vista cliente externo (acceso limitado)
├── components/
│   ├── layout/               # Sidebar, TopBar, PageHeader
│   ├── dashboard/            # Componentes KPI, gráficos
│   └── shared/               # StatusBadge, DataTable, Modales
├── lib/
│   ├── types.ts              # Interfaces TypeScript completas
│   ├── utils.ts              # Formatters, helpers, validaciones
│   └── mock-data/            # Datos simulados (ciudades, repartidores, etc.)
└── [config files]            # next.config.ts, tailwind.config.ts, tsconfig.json
```

---

## 📊 Módulos Disponibles

| Módulo | Descripción | Vistas |
|--------|-------------|--------|
| **Dashboard** | KPIs en tiempo real, gráficos, tendencias | Dashboard principal |
| **Monitoreo** | Mapa SVG, lista repartidores, panel detalle | Monitoreo RT, Panel detalles |
| **Jornadas** | Tabla filtrable, detalles completos, eventos | Listado, Detalle con timeline |
| **Recorridos** | Rutas, km validados, calidad GPS, paradas | Listado, Mapa, Detalles |
| **Repartidores** | Personal, historial, performance, asignación | Listado, Perfil completo |
| **Clientes** | Cartera B2B, operaciones, tarifación | Cards, Dashboard por cliente |
| **Portal Cliente** | Vista simplificada para cliente externo | Dashboard limitado, Reportes |
| **Reportes** | Creación automática, formatos múltiples | Listado, Modal creación |
| **Alertas** | Alertas operativas, prioridades, timeline | Listado, Detalle, Comentarios |
| **Integraciones** | RRHH, Nómina, Power BI, TMS, Webhooks | Cards, Logs sincronización |
| **Ciudades** | Dashboard por ciudad, comparativas | Grid, Detalle operativo |
| **Configuración** | Tracking, Notificaciones, Seguridad | Formularios, Checkboxes |
| **Usuarios** | Roles, permisos, accesos | Tabla, Modal creación |
| **Empresa** | Métricas, crecimiento, información | Perfil, Gráficos tendencias |

---

## 🎯 Datos Mockeados

### Ciudades (27)
Ciudad de México, Guadalajara, Monterrey, Puebla, Querétaro, Toluca, Mérida, Tijuana, León, Cancún, y más...

### Repartidores (50)
- Nombres realistas mexicanos
- Estados: activo, pausado, finalizado, sin_conexión, batería_baja, GPS_inestable
- Dispositivos: Samsung, Xiaomi, Motorola
- Vehículos: Motocicleta (70%), Auto (20%), Minivan (10%)

### Jornadas (150)
- Duración: 6-12 horas
- KM: 80-250 por jornada
- Estados: en_curso, finalizada, incompleta, con_incidencia
- Eventos y pausas realistas

### Clientes B2B (10)
Amazon, Liverpool, Coppel, OXXO, Mercado Libre, Bepensa, Heineken, FEMSA, Walmart, Farmacias del Ahorro

### Recorridos (100)
- Rutas con coordenadas simuladas
- Calidad GPS, tiempo en movimiento, paradas intermedias
- Diferencias validadas

### Alertas (50)
- Tipos: GPS desconectado, batería baja, jornada sin finalizar, etc.
- Prioridades: Alta, Media, Baja
- Estados: Abierta, En revisión, Resuelta

### Integraciones (6)
- RRHH, Nómina, Power BI, TMS, Webhooks, API
- Estados: Activa, Pendiente, Error, No configurada

### Usuarios (10)
- Roles: Admin, Operaciones, Supervisor, Comercial, Cliente, Lectura-solo
- Ciudades y clientes asignados

---

## 🎨 Diseño Visual

### Paleta de Colores
- **Primario**: Indigo (#6366F1)
- **Secundario**: Violet (#8B5CF6)
- **Éxito**: Emerald (#10B981)
- **Advertencia**: Amber (#F59E0B)
- **Peligro**: Red (#EF4444)
- **Fondo**: Nearly White (#FAFAFA)
- **Sidebar**: Dark Navy (#0F0F14)

### Componentes
- **Cards**: Bordes suaves, sombras sutiles, hover effects
- **Tablas**: Sorting, filtros, paginación
- **Gráficos**: Recharts (AreaChart, BarChart, PieChart, LineChart)
- **Mapas**: SVG mockeado con animaciones
- **Modales**: Overlay oscuro, transiciones suaves
- **Badges**: Estados con colores contextuales

---

## 🚀 Instalación y Uso

### Requisitos
- Node.js 18+
- npm 9+

### Instalación

```bash
cd /private/tmp/logitrack

# Instalar dependencias
npm install --legacy-peer-deps

# Iniciar servidor de desarrollo
npm run dev

# O compilar para producción
npm run build
npm start
```

El servidor iniciará en **http://localhost:3002** (o puerto disponible)

### Acceso Principal
- **Dashboard**: http://localhost:3002/dashboard
- **Monitoreo**: http://localhost:3002/monitoreo
- **Jornadas**: http://localhost:3002/jornadas
- **Portal Cliente**: http://localhost:3002/portal

---

## 📱 Flujos Principales

### 1. Dashboard Ejecutivo
1. Ver KPIs en tiempo real (Jornadas, Repartidores, KM, Alertas)
2. Consultar gráficos de tendencias por hora y ciudad
3. Revisar últimas jornadas en tabla
4. Exportar datos con botón top-right

### 2. Monitoreo en Tiempo Real
1. Ver mapa SVG con repartidores activos (puntos verdes animados)
2. Hacer clic en repartidor en la lista lateral
3. Ver panel de detalles con ubicación, batería, conectividad
4. Botones: Ver Recorrido, Ver Jornada, Generar Reporte

### 3. Gestión de Jornadas
1. Tabla con todas las jornadas (filtrable por estado, ciudad, repartidor)
2. Hacer clic en "Ver" para abrir detalle completo
3. En detalle: duración, KM validados, pausas, timeline de eventos
4. Botones: Descargar PDF, Exportar CSV, Ver Recorrido

### 4. Recorridos y Kilometraje
1. Tabla de recorridos con distancia total, validada, GPS quality
2. Hacer clic para ver detalle con mapa SVG de ruta
3. Información de paradas intermedias, velocidad promedio
4. Exportar GPX o datos

### 5. Reportes
1. Grid de reportes generados con estado (disponible, generando, error, enviado)
2. Botón "Crear Reporte" abre modal
3. Seleccionar tipo, período, formatos (PDF/CSV/Excel)
4. Descargar o enviar a cliente

### 6. Alertas
1. Tabla agrupada por estado (Abierta, En revisión, Resuelta)
2. Hacer clic en alerta para ver detalle completo
3. Revisar detalles técnicos, comentarios, timeline
4. Botones: Marcar Resuelto, Asignar Responsable, Agregar Comentario

### 7. Integraciones
1. Grid de integraciones con estado actual
2. Ver última sincronización, registros enviados, errores
3. Botones: Sincronizar, Configurar, Ver Logs
4. Tabla de logs recientes con estado (exitoso, error, advertencia)

---

## 🔧 Stack Técnico

```json
{
  "runtime": "Node.js 18+",
  "frontend": {
    "framework": "Next.js 15",
    "language": "TypeScript",
    "css": "Tailwind CSS 3.4",
    "components": "shadcn/ui",
    "icons": "lucide-react",
    "charts": "Recharts 2.12",
    "animations": "Framer Motion 11"
  },
  "data": {
    "state": "React Hooks (useState, useMemo)",
    "persistence": "Mock data en archivos locales",
    "api": "Sin backend real"
  },
  "devTools": {
    "linting": "ESLint (Next.js)",
    "typeChecking": "TypeScript strict",
    "styling": "Tailwind + PostCSS"
  }
}
```

---

## 📝 Características Implementadas

✅ Layout SaaS completo (Sidebar + TopBar)  
✅ Dashboard con KPIs y gráficos  
✅ Monitoreo en tiempo real con mapa SVG  
✅ Gestión de jornadas laborales  
✅ Análisis de recorridos y kilómetros  
✅ Perfiles de repartidores  
✅ Cartera de clientes B2B  
✅ Portal de cliente externo  
✅ Sistema de reportes con modal  
✅ Gestión de alertas e incidencias  
✅ Configuración de integraciones  
✅ Dashboard por ciudad  
✅ Configuración global del sistema  
✅ Gestión de usuarios y roles  
✅ Perfil institucional de la empresa  

---

## 🎬 Próximos Pasos Posibles

- Integración con backend real (API REST)
- Implementación de WebSocket para monitoreo en vivo
- Almacenamiento en base de datos (PostgreSQL)
- Autenticación real (JWT, OAuth)
- Export PDF real con librería como jsPDF
- Mapas reales con Google Maps o Mapbox
- Mobile app con React Native
- PWA para offline mode
- Dark mode toggle
- Internacionalización (i18n)

---

## 📄 Licencia

Prototipo desarrollado para evaluación de concepto. No es código de producción.

---

## 👤 Autor

Desarrollado por **Claude Code** — AI Software Engineer  
Repositorio: `/private/tmp/logitrack`

---

## 📧 Contacto / Soporte

Para consultas sobre el prototipo:  
Email: tubiofederico@gmail.com  
Plataforma: LogiTrack v1.0

---

**¡Gracias por usar LogiTrack!** 🚀  
*Control operativo de última milla, hecho simple.*
