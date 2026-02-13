/**
 * Modelo de Toast para notificaciones
 * Equivalente al ToastContext del proyecto React
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

export interface ToastOptions {
  message: string;
  type: ToastType;
  duration?: number;
}
