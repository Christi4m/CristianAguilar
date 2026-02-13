import { Injectable, signal } from '@angular/core';
import { Toast, ToastOptions, ToastType } from '../models/toast.model';

/**
 * Servicio de Toast
 * Equivalente al ToastContext del proyecto React
 * Usa Signals de Angular 17 para reactividad
 */
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private toastsSignal = signal<Toast[]>([]);

  // Señal de solo lectura para componentes
  toasts = this.toastsSignal.asReadonly();

  private readonly DEFAULT_DURATION = 3000;

  /**
   * Muestra un toast de éxito
   */
  success(message: string, duration?: number): void {
    this.show({ message, type: 'success', duration });
  }

  /**
   * Muestra un toast de error
   */
  error(message: string, duration?: number): void {
    this.show({ message, type: 'error', duration });
  }

  /**
   * Muestra un toast de advertencia
   */
  warning(message: string, duration?: number): void {
    this.show({ message, type: 'warning', duration });
  }

  /**
   * Muestra un toast de información
   */
  info(message: string, duration?: number): void {
    this.show({ message, type: 'info', duration });
  }

  /**
   * Muestra un toast genérico
   */
  show(options: ToastOptions): void {
    const toast: Toast = {
      id: this.generateId(),
      message: options.message,
      type: options.type,
      duration: options.duration || this.DEFAULT_DURATION,
    };

    this.toastsSignal.update((toasts) => [...toasts, toast]);

    // Auto-remove después del duration
    if (toast.duration && toast.duration > 0) {
      setTimeout(() => {
        this.remove(toast.id);
      }, toast.duration);
    }
  }

  /**
   * Elimina un toast por ID
   */
  remove(id: string): void {
    this.toastsSignal.update((toasts) => toasts.filter((t) => t.id !== id));
  }

  /**
   * Elimina todos los toasts
   */
  clear(): void {
    this.toastsSignal.set([]);
  }

  /**
   * Genera un ID único para el toast
   */
  private generateId(): string {
    return `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
