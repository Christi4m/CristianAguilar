import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';
import { Toast } from '../../../core/models/toast.model';

/**
 * Componente Toast
 * Equivalente al ToastComponent del proyecto React
 * Muestra notificaciones toast en la esquina superior derecha
 */
@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
})
export class ToastComponent {
  private toastService = inject(ToastService);

  // Signal reactiva de toasts
  toasts = this.toastService.toasts;

  /**
   * Remueve un toast por ID
   */
  removeToast(id: string): void {
    this.toastService.remove(id);
  }

  /**
   * Obtiene el ícono según el tipo de toast
   */
  getIcon(type: Toast['type']): string {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      default:
        return 'ℹ';
    }
  }
}
