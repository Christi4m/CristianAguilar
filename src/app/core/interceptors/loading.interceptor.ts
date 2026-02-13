import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

/**
 * Interceptor para manejar el estado de loading automáticamente
 * Similar al comportamiento del LoadingContext en React
 */
export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  // Mostrar loading antes de la petición
  loadingService.show();

  // Ocultar loading después de la petición (éxito o error)
  return next(req).pipe(finalize(() => loadingService.hide()));
};
