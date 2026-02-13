import { ApplicationConfig } from '@angular/core';
import {
  provideRouter,
  withPreloading,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { apiInterceptor } from './core/interceptors/api.interceptor';
import { loadingInterceptor } from './core/interceptors/loading.interceptor';
import { CustomPreloadStrategy } from './core/strategies/preload-strategy';

/**
 * Configuración principal de la aplicación
 * Equivalente al setup de providers en React (App.tsx con contexts)
 * Optimizado con preloading, scroll restoration y view transitions
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withPreloading(CustomPreloadStrategy),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      withViewTransitions(),
    ),
    provideHttpClient(withInterceptors([loadingInterceptor, apiInterceptor])),
  ],
};
