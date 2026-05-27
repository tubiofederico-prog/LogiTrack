import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, differenceInHours, differenceInMinutes, differenceInSeconds } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Formatters
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return format(d, "dd/MM/yyyy");
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return format(d, "dd/MM/yyyy HH:mm");
}

export function formatTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return format(d, "HH:mm");
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m`;
  }
  return `${secs}s`;
}

export function formatKilometers(km: number): string {
  return `${km.toFixed(2)} km`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount);
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

// Time calculations
export function calculateDuration(start: Date, end: Date): number {
  return Math.floor(differenceInSeconds(end, start));
}

export function calculateDurationString(start: Date, end: Date): string {
  return formatDuration(calculateDuration(start, end));
}

export function calculateHoursMinutes(start: Date, end: Date): { hours: number; minutes: number } {
  const totalSeconds = calculateDuration(start, end);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  return { hours, minutes };
}

// Random helpers
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Status colors and styles
export const statusColors = {
  activo: { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-300" },
  pausado: { bg: "bg-yellow-100", text: "text-yellow-700", border: "border-yellow-300" },
  finalizado: { bg: "bg-gray-100", text: "text-gray-700", border: "border-gray-300" },
  sin_conexion: { bg: "bg-red-100", text: "text-red-700", border: "border-red-300" },
  bateria_baja: { bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-300" },
  gps_inestable: { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-300" },
  pendiente: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" },
  en_curso: { bg: "bg-sky-100", text: "text-sky-700", border: "border-sky-300" },
  incompleta: { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-300" },
  con_incidencia: { bg: "bg-pink-100", text: "text-pink-700", border: "border-pink-300" },
  alta: { bg: "bg-red-100", text: "text-red-700", border: "border-red-300" },
  media: { bg: "bg-yellow-100", text: "text-yellow-700", border: "border-yellow-300" },
  baja: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" },
  abierta: { bg: "bg-red-100", text: "text-red-700", border: "border-red-300" },
  en_revision: { bg: "bg-yellow-100", text: "text-yellow-700", border: "border-yellow-300" },
  resuelta: { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-300" },
};

// Distance calculation (simplified haversine)
export function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Validation helpers
export function isEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isPhoneNumber(phone: string): boolean {
  return /^\+?[\d\s\-()]{10,}$/.test(phone);
}
