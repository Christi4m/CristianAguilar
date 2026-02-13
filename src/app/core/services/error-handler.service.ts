import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastService } from '../services/toast.service';

/**
 * Servicio centralizado de manejo de errores
 * Patrón: Error Handler Service con logging estructurado
 */
@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService {
  constructor(private toastService: ToastService) {}

  /**
   * Maneja errores HTTP de forma centralizada
   */
  handleHttpError(error: HttpErrorResponse, customMessage?: string): void {
    let userMessage: string;

    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      console.error('Client Error:', error.error.message);
      userMessage = 'Error de conexión. Verifica tu internet.';
    } else {
      // Error del lado del servidor
      console.error(`Server Error: ${error.status}`, error.message);

      switch (error.status) {
        case 400:
          userMessage =
            customMessage || 'Datos inválidos. Verifica los campos.';
          break;
        case 401:
          userMessage = 'No autorizado. Inicia sesión nuevamente.';
          break;
        case 403:
          userMessage = 'No tienes permisos para esta acción.';
          break;
        case 404:
          userMessage = customMessage || 'Recurso no encontrado.';
          break;
        case 409:
          userMessage = customMessage || 'Conflicto con un recurso existente.';
          break;
        case 500:
          userMessage = 'Error del servidor. Intenta más tarde.';
          break;
        default:
          userMessage = customMessage || 'Ha ocurrido un error inesperado.';
      }
    }

    this.toastService.error(userMessage);
  }

  /**
   * Maneja errores de lógica de negocio
   */
  handleBusinessError(message: string, details?: any): void {
    console.error('Business Error:', message, details);
    this.toastService.warning(message);
  }

  /**
   * Log de errores no críticos (para debugging)
   */
  logError(context: string, error: any): void {
    console.error(`[${context}]`, error);
  }
}
