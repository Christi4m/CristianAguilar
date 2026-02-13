import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';
import { LoadingService } from '../../core/services/loading.service';

/**
 * Componente Home
 * Página de inicio con navegación a productos
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private toastService = inject(ToastService);
  private loadingService = inject(LoadingService);

  testToast(type: 'success' | 'error' | 'warning' | 'info'): void {
    const messages = {
      success: '¡Operación exitosa!',
      error: 'Ha ocurrido un error',
      warning: 'Advertencia importante',
      info: 'Información del sistema',
    };

    this.toastService[type](messages[type]);
  }

  testLoading(): void {
    this.loadingService.show();
    setTimeout(() => {
      this.loadingService.hide();
      this.toastService.success('Loading completado');
    }, 2000);
  }
}
