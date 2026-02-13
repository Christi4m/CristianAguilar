import { Injectable, signal } from '@angular/core';

/**
 * Servicio de Loading
 * Equivalente al LoadingContext del proyecto React
 * Usa Signals de Angular 17 para reactividad
 */
@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private loadingSignal = signal(false);
  private loadingCountSignal = signal(0);

  // Señal de solo lectura para componentes
  loading = this.loadingSignal.asReadonly();
  loadingCount = this.loadingCountSignal.asReadonly();

  /**
   * Muestra el indicador de carga
   */
  show(): void {
    this.loadingCountSignal.update((count) => count + 1);
    this.loadingSignal.set(true);
  }

  /**
   * Oculta el indicador de carga
   */
  hide(): void {
    this.loadingCountSignal.update((count) => {
      const newCount = Math.max(0, count - 1);
      if (newCount === 0) {
        this.loadingSignal.set(false);
      }
      return newCount;
    });
  }

  /**
   * Fuerza el reset del loading
   */
  reset(): void {
    this.loadingCountSignal.set(0);
    this.loadingSignal.set(false);
  }
}
